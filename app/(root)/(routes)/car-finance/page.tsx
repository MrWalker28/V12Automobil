import type { Metadata } from "next";
import PageHeading from "@/components/ui/PageHeading";
import OtherFinanceOptions from "@/components/car-finance/OtherFinanceOptions";
import CtaBand from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Car Finance | V12 Automobil",
};

export default function CarFinancePage() {
  return (
    <>
      <PageHeading
        eyebrow="Funding"
        title="Car Finance"
        intro="Tailored funding for Prestige and Performance Cars, arranged through specialist lenders who understand the market."
        ctaLabel="Apply for Finance"
        ctaHref="/car-finance/apply-for-finance"
        showRepresentativeApr
      />
      <OtherFinanceOptions heading="Explore our finance options" />
      <CtaBand />
    </>
  );
}
