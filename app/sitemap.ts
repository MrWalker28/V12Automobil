import type { MetadataRoute } from "next";
import { getAllStock } from "@/actions/get-stocks";
import { isLiveStatus } from "@/lib/live-stock";
import { guides } from "@/lib/buyers-guides";
import { SITE_URL } from "@/lib/site";

// Match the inventory feed's revalidation interval, including on Vercel.
export const revalidate = 60;

// Only published destinations. The sold gallery has no individual advert routes.
const pages = [
  "/",
  "/inventory",
  "/buyers-guides",
  ...guides.map((guide) => guide.href),
  "/previously-sold",
  "/car-finance",
  "/car-finance/apply-for-finance",
  "/car-finance/hire-purchase",
  "/car-finance/pcp-finance",
  "/car-finance/lease-purchase",
  "/car-finance/car-refinance",
  "/car-finance/releasing-equity",
  "/sell-your-car",
  "/services/vehicle-sourcing",
  "/services/warranty",
  "/meet-the-team",
  "/why-v12-automobil",
  "/reviews",
  "/contact-us",
  "/cookie-policy",
  "/privacy-policy",
  "/terms-conditions",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = new Set(pages);
  // Let a failed refresh throw so Next keeps the last successful sitemap.
  const stock = await getAllStock();
  for (const { id, meta } of stock) {
    if (typeof id !== "string" || !/^[A-Za-z0-9_-]+$/.test(id)) continue;
    if (!isLiveStatus(meta?.status)) continue;
    paths.add(`/inventory/${id}`);
  }
  if (stock.length && paths.size === pages.length) {
    console.warn(
      "Sitemap: no eligible adverts in the current DealerKit feed. Check stock statuses.",
    );
  }

  return Array.from(paths, (path) => ({ url: SITE_URL + path }));
}
