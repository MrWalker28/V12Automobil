"use server";

import { getAutotraderToken } from "@/actions/authenticate-autotrader";
import { AutotraderResult, readAutotraderError } from "@/lib/autotrader-error";
import type { AutotraderStockListResponse } from "@/public/autotrader-type";

const BASE_URL = process.env.AUTOTRADER_BASE_URL!;
const ADVERTISER_ID = process.env.AUTOTRADER_ID!;

export async function getPreviouslySoldStock(
  page = 1,
  pageSize = 20,
): Promise<AutotraderResult<AutotraderStockListResponse>> {
  const token = await getAutotraderToken();

  const url = new URL(`${BASE_URL}/stock`);
  url.searchParams.set("advertiserId", ADVERTISER_ID);
  url.searchParams.set("lifecycleState", "SOLD");
  url.searchParams.set("page", String(page));
  url.searchParams.set("pageSize", String(pageSize));

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    // Next.js cache
    next: {
      revalidate: 300,
    },
  });

  if (!response.ok) {
    return readAutotraderError(response);
  }

  const data = (await response.json()) as AutotraderStockListResponse;
  return { ok: true, data };
}
