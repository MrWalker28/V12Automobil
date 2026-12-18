import type { Metadata } from "next";
import PageHeading from "@/components/ui/PageHeading";
import WarrantyBenefits from "@/components/services/WarrantyBenefits";
import CtaBand from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Warranty | V12 Automobil",
  description:
    "The most comprehensive and advanced warranty cover available, protecting your investment against unexpected issues and high repair costs.",
};

export default function WarrantyPage() {
  return (
    <>
      <PageHeading
        eyebrow="Services"
        bgSrc="/images/large_range_rover_black.jpg"
        title="Benefits of Warranty"
        intro="The most comprehensive and advanced warranty cover available, protecting your investment against unexpected issues and high repair costs."
      />

      <CtaBand
        heading="Want to add Warranty to your car?"
        copy="Speak to our team about cover options and pricing."
        showRepresentativeApr={false}
      />

      <WarrantyBenefits />

      <CtaBand />
    </>
  );
}
