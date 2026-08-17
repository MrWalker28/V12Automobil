import type { Metadata } from "next";
import Link from "next/link";
import PageHeading from "@/components/ui/PageHeading";
import SoldSection from "@/components/about/SoldSection";

export const metadata: Metadata = {
  title: "Previously Sold | V12 Automobil",
};

export default function PreviouslySoldPage() {
  return (
    <>
      <PageHeading
        eyebrow="Previously Sold"
        title="Coming Soon"
        intro="Work in progress. Check back soon."
      />
      {/* <SoldSection /> */}
    </>
  );
}
