import type { Metadata } from "next";
import PageHeading from "@/components/ui/PageHeading";
import TabStrip from "@/components/about/TabStrip";
import TrustindexWidget from "@/components/about/TrustindexWidget";
import CtaBand from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  description: "Read customer reviews of V12 Automobil and learn about other drivers’ experiences buying and selling prestige cars.",
  title: "Reviews | V12 Automobil",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeading
        eyebrow="What Our Customers Say"
        title="Reviews"
        intro="See what our customers are saying about us."
      />
      <TabStrip active="Reviews" />
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <TrustindexWidget />
      </section>
      <CtaBand />
    </>
  );
}
