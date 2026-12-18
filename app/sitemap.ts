import type { MetadataRoute } from "next";
import { getAllStock } from "@/actions/get-stocks";

const origin = "https://www.v12automobil.co.uk";
const pages = [
  "/",
  "/car-finance",
  "/car-finance/car-refinance",
  "/car-finance/hire-purchase",
  "/car-finance/lease-purchase",
  "/car-finance/pcp-finance",
  "/car-finance/releasing-equity",
  "/contact-us",
  "/cookie-policy",
  "/history-of-v12",
  "/inventory",
  "/meet-the-team",
  "/previously-sold",
  "/privacy-policy",
  "/reviews",
  "/sell-your-car",
  "/services",
  "/services/vehicle-sourcing",
  "/services/warranty",
  "/terms-conditions",
  "/why-v12-automobil"
];

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const urls = pages.map((path) => ({ url: origin + path }));
  try {
    const stock = await getAllStock();
    for (const id of new Set(stock.map((car) => car.id).filter(Boolean))) {
      urls.push({ url: origin + "/inventory/" + encodeURIComponent(id) });
    }
  } catch {
    console.warn("Stock feed unavailable when generating the V12 sitemap");
  }
  return urls;
}
