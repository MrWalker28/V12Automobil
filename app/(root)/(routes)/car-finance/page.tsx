import type { Metadata } from "next";
import PageHeading from "@/components/ui/PageHeading";
import OtherFinanceOptions from "@/components/car-finance/OtherFinanceOptions";
import CtaBand from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  description: "Compare PCP, hire purchase and lease purchase for prestige cars. Explore refinancing, final payments and questions to ask before applying.",
  title: "Car Finance | V12 Automobil",
};

export default function CarFinancePage() {
  return (
    <>
      <PageHeading
        eyebrow="Funding"
        title="Car Finance"
        intro="Start with what you want to do at the end of the term. Compare the cost of owning the car with the flexibility of returning it. Check any final payment, mileage conditions and fees alongside the monthly figure."
        ctaLabel="Apply for Finance"
        ctaHref="/car-finance/apply-for-finance"
        showRepresentativeApr
      />
      <OtherFinanceOptions heading="Explore our finance options" />
      <CtaBand />
    </>
  );
}
