import type { Metadata } from "next";
import PageHeading from "@/components/ui/PageHeading";
import WhySellSection from "@/components/sell/WhySellSection";
import SellCarForm from "@/components/sell/SellCarForm";
import CtaBand from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Sell Your Car | V12 Automobil",
  description:
    "Enquire with us to get a bespoke valuation for your vehicle. No-obligation valuations, no hidden fees, flexible selling options.",
};

export default function SellYourCarPage() {
  return (
    <>
      <PageHeading
        eyebrow="Sell Your Car"
        title="Sell Your Car"
        intro="For a valuation of your prestige or performance car, have its mileage, service history and factory options to hand. Mention any outstanding finance and recent work when you enquire."
        bgSrc="/images/large_range_rover.jpg"
      />

      <SellCarForm />
      <WhySellSection />
      <CtaBand />
    </>
  );
}
