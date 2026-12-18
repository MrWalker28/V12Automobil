import type { Metadata } from "next";
import PageHeading from "@/components/ui/PageHeading";
import VehicleSourcingBenefits from "@/components/services/VehicleSourcingBenefits";
import VehicleSourcingForm from "@/components/services/VehicleSourcingForm";
import CtaBand from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Source Your Supercar | Luxury Car Sourcing | V12 Automobil",
  description:
    "We specialise in sourcing luxury and high-performance vehicles, using our wide network to find the perfect car that matches your needs.",
};

export default function VehicleSourcingPage() {
  return (
    <>
      <PageHeading
        eyebrow="Services"
        title="Let Us Source Your Next Car"
        intro="Looking for a particular prestige car in the UK? Specify the model, budget, mileage range and must-have options. Tell us where you can compromise, such as colour or wheel design, so we can narrow the search."
        bgSrc="/images/large_porsche_911_turbo.jpg"
        ctaLabel="Source Vehicle"
        ctaHref="#form"
      />

      <VehicleSourcingBenefits />
      <VehicleSourcingForm />
      <CtaBand />
    </>
  );
}
