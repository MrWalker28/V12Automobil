import type { Metadata } from "next";
import FinanceHero from "@/components/car-finance/FinanceHero";
import FinanceIntro from "@/components/car-finance/FinanceIntro";
import BenefitsGrid from "@/components/car-finance/BenefitsGrid";
import ConsiderSplit from "@/components/car-finance/ConsiderSplit";
import OtherFinanceOptions from "@/components/car-finance/OtherFinanceOptions";
import CtaBand from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  title: "Personal Contract Purchase | PCP Car Finance | V12 Automobil",
  description:
    "V12 Automobil can assist you in securing your dream supercar through Personal Contract Purchase. PCP finance offers low monthly payments and flexible terms.",
};

const BENEFITS = [
  {
    title: "Lower monthly payments",
    copy: "Monthly instalments are usually lower than other car finance options, making it easier to afford more prestigious cars.",
  },
  {
    title: "Flexibility at the end of the term",
    copy: 'You can return the car, trade it in for a new one, or pay a final "balloon payment" to own it at the end of the agreement.',
  },
  {
    title: "Easy to budget",
    copy: "PCP helps you manage your finances with fixed monthly payments and flexible options at the end of the agreement.",
  },
  {
    title: "Low deposit",
    copy: "Reduces the upfront cost of purchasing a car, to free up personal or business funds or to make a higher specification vehicle more affordable.",
  },
  {
    title: "Protected against depreciation",
    copy: "The lender sets a Guaranteed Minimum Future Value (GMFV), so you don't have to worry about the car losing more value than expected.",
  },
  {
    title: "Change cars more frequently",
    copy: "Monthly payments are based on depreciation, allowing you to upgrade to a new car with another PCP agreement at the end of the contract without having to pay the vehicle value in full.",
  },
];

const CONSIDERATIONS = [
  "You have to agree upfront to the mileage limit. If you exceed this, you'll be charged a fee for each additional mile over the limit.",
  "You will have to pay for any damage to the vehicle above wear and tear if you want to return the car.",
  "You have to make a large final payment if you want to keep the car. You don't own the car until this payment is made.",
  "Early termination may result in additional costs.",
  "You are bound to the terms of the agreement, so ensure you are able to afford the repayments, even if your circumstances change.",
  "Missing payments can harm your credit score and impact future borrowing. If you default on your payments, the vehicle may be repossessed without a court order.",
];

export default function PcpFinancePage() {
  return (
    <>
      <FinanceHero
        current="Personal Contract Purchase (PCP)"
        eyebrow="Car Finance"
        title="PCP car finance"
        intro="How does Personal Contract Purchase work? Compare quotes using the same deposit, term and annual mileage. Check the APR, total amount payable and optional final payment before deciding whether you want to keep the car."
        heroLabel="Image placeholder Range Rover"
        imageSrc="/images/pcp-page.png"
      />

      <FinanceIntro
        heading="What is Personal Contract Purchase (PCP) car finance?"
        paragraphs={[
          "With PCP, part of the car’s price is deferred to the end of the agreement. After any deposit, you make monthly payments over a fixed term. Interest may also be charged on the deferred amount.",
          "To keep the car, pay the optional final payment and any purchase fee. To return it, check the agreed mileage and condition rules. Excess mileage and damage beyond fair wear and tear can mean extra charges.",
          "If you plan to change cars, compare a part exchange valuation with the lender’s settlement figure first. A new agreement is a separate decision and depends on approval.",
        ]}
        quote={{
          text: "After finding the right vehicle, Nadim sourced the finance to push the deal through. The whole transaction went smoothly with regular updates all through. I would recommend Nadim and V12 to source and/or finance your next vehicle.",
          author: "Simon Ward",
        }}
      />

      <BenefitsGrid
        heading="Benefits of Personal Contract Purchase (PCP) car finance"
        items={BENEFITS}
      />

      <ConsiderSplit
        imageLabel="Image placeholder Mercedes"
        imageSrc="/images/mercedes.jpg"
        heading="Things to consider before choosing a PCP finance product"
        items={CONSIDERATIONS}
      />

      <OtherFinanceOptions excludeHref="/car-finance/pcp-finance" />
      <CtaBand />
    </>
  );
}
