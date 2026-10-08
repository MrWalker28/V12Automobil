import { unstable_cache } from "next/cache";
import { AutotraderResult, readAutotraderError } from "@/lib/autotrader-error";
import type {
  AutotraderStockItem,
  AutotraderStockListResponse,
} from "@/public/autotrader-type";

const BASE_URL = process.env.AUTOTRADER_BASE_URL!;
const KEY = process.env.AUTOTRADER_KEY!;
const SECRET = process.env.AUTOTRADER_SECRET!;
const ADVERTISER_ID = process.env.AUTOTRADER_ID!;

// Autotrader permits at most three Stock API runs per day and forbids calling
// it as visitors browse. Sold stock is fetched in one run, kept in the Next.js
// data cache for 8 hours, and every page view (and page number) reads from it.
const SOLD_STOCK_REVALIDATE_SECONDS = 8 * 60 * 60;
const SOLD_STOCK_PAGE_SIZE = 100;

class AutotraderFetchError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function authenticate(): Promise<string> {
  const response = await fetch(`${BASE_URL}/authenticate`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ key: KEY, secret: SECRET }).toString(),
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await readAutotraderError(response);
    throw new AutotraderFetchError(
      response.status,
      error.ok ? "Autotrader authentication failed" : error.message,
    );
  }

  const { access_token } = (await response.json()) as { access_token: string };
  return access_token;
}

// Throws on failure so an error response is never cached.
const fetchSoldStock = unstable_cache(
  async (): Promise<AutotraderStockItem[]> => {
    console.info("[autotrader] Calling Stock API for sold stock");
    const token = await authenticate();

    const url = new URL(`${BASE_URL}/stock`);
    url.searchParams.set("advertiserId", ADVERTISER_ID);
    url.searchParams.set("lifecycleState", "SOLD");
    url.searchParams.set("page", "1");
    url.searchParams.set("pageSize", String(SOLD_STOCK_PAGE_SIZE));

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    if (!response.ok) {
      const error = await readAutotraderError(response);
      throw new AutotraderFetchError(
        response.status,
        error.ok ? "Autotrader request failed" : error.message,
      );
    }

    const data = (await response.json()) as AutotraderStockListResponse;
    return data.results;
  },
  ["autotrader-sold-stock"],
  {
    revalidate: SOLD_STOCK_REVALIDATE_SECONDS,
    tags: ["autotrader-sold-stock"],
  },
);

// Paginates the cached sold stock in memory, so page numbers never trigger
// extra Autotrader calls.
export async function getPreviouslySoldStock(
  page = 1,
  pageSize = 20,
): Promise<AutotraderResult<AutotraderStockListResponse>> {
  try {
    const all = await fetchSoldStock();
    const start = (page - 1) * pageSize;
    return {
      ok: true,
      data: {
        results: all.slice(start, start + pageSize),
        totalResults: all.length,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      ok: false,
      status: error instanceof AutotraderFetchError ? error.status : 500,
      message:
        error instanceof Error
          ? error.message
          : "Autotrader API error. Please try again.",
    };
  }
}
