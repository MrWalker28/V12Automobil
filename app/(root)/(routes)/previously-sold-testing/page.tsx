import type { Metadata } from "next";
import { redirect } from "next/navigation";
import PageHeading from "@/components/ui/PageHeading";
import SoldSection from "@/components/about/SoldSection";
import CtaBand from "@/components/ui/CtaBand";
import AutotraderErrorToast from "@/components/about/AutotraderErrorToast";
import InventoryPagination from "@/components/inventory/InventoryPagination";
import { getPreviouslySoldStock } from "@/lib/autotrader";

export const metadata: Metadata = {
  title: "Previously Sold (Testing) | V12 Automobil",
  robots: { index: false, follow: false },
};

const PAGE_SIZE = 12;

export default async function PreviouslySoldPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const requestedPage = Number(params.page) || 1;

  const result = await getPreviouslySoldStock(requestedPage, PAGE_SIZE);
  const stock = result.ok ? result.data.results : [];
  const totalResults = result.ok ? result.data.totalResults : 0;
  const lastPage = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));

  if (result.ok && requestedPage > lastPage && totalResults > 0) {
    redirect(
      lastPage > 1
        ? `/previously-sold-testing?page=${lastPage}`
        : "/previously-sold-testing",
    );
  }

  const pageNo = Math.min(requestedPage, lastPage);
  const start = (pageNo - 1) * PAGE_SIZE;

  return (
    <>
      <PageHeading eyebrow="Previously Sold" title="Previously Sold" intro="" />
      {totalResults > 0 && (
        <p className="mx-auto max-w-7xl px-6 py-4 text-md text-neutral-200">
          {`Showing ${start + 1} to ${Math.min(start + PAGE_SIZE, totalResults)} of ${totalResults} results`}
        </p>
      )}
      <SoldSection stock={stock} />
      <InventoryPagination
        currentPage={pageNo}
        lastPage={lastPage}
        searchParams={params}
        basePath="/previously-sold-testing"
      />
      {!result.ok && <AutotraderErrorToast message={result.message} />}
      <CtaBand />
    </>
  );
}
