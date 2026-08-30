import type { Metadata } from "next";
import PageHeading from "@/components/ui/PageHeading";
import TabStrip from "@/components/about/TabStrip";

export const metadata: Metadata = {
  title: "Reviews | V12 Automobil",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeading
        eyebrow="What Our Customers Say"
        title="Coming Soon"
        intro="We're pulling together reviews from our customers. Check back soon."
      />
      <TabStrip active="Reviews" />
    </>
  );
}
