import type { Metadata } from "next";
// import { redirect } from "next/navigation";
import PageHeading from "@/components/ui/PageHeading";
// import SoldSection from "@/components/about/SoldSection";
import PreviouslySoldLocalGrid from "@/components/about/PreviouslySoldLocalGrid";
// import AutotraderErrorToast from "@/components/about/AutotraderErrorToast";
// import InventoryPagination from "@/components/inventory/InventoryPagination";
// import { getPreviouslySoldStock } from "@/actions/get-previously-sold-stock";

export const metadata: Metadata = {
  title: "Previously Sold | V12 Automobil",
};

// const PAGE_SIZE = 12;

export default async function PreviouslySoldPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  // const requestedPage = Number(params.page) || 1;

  // const result = await getPreviouslySoldStock(requestedPage, PAGE_SIZE);
  // const stock = result.ok ? result.data.results : [];
  // const totalResults = result.ok ? result.data.totalResults : 0;
  // const lastPage = Math.max(1, Math.ceil(totalResults / PAGE_SIZE));

  // if (result.ok && requestedPage > lastPage && totalResults > 0) {
  //   redirect(
  //     lastPage > 1 ? `/previously-sold?page=${lastPage}` : "/previously-sold",
  //   );
  // }

  // const pageNo = Math.min(requestedPage, lastPage);
  // const start = (pageNo - 1) * PAGE_SIZE;

  return (
    <>
      <PageHeading
        eyebrow="Previously Sold"
        title="Previously Sold"
        intro="A look back at some of the cars we've delivered to happy owners."
      />
      {/* {totalResults > 0 && (
        <p className="mx-auto max-w-7xl px-6 py-4 text-md text-neutral-200">
          {`Showing ${start + 1} to ${Math.min(start + PAGE_SIZE, totalResults)} of ${totalResults} results`}
        </p>
      )} */}
      {/* <SoldSection stock={stock} /> */}

      <PreviouslySoldLocalGrid />
      {/* <InventoryPagination
        currentPage={pageNo}
        lastPage={lastPage}
        searchParams={params}
        basePath="/previously-sold"
      /> */}
      {/* {!result.ok && <AutotraderErrorToast message={result.message} />} */}
    </>
  );
}
