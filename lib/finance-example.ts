import type { FinanceQuote } from "@/lib/codeweavers";

// The quote's figures, with the APR added if the lender didn't list it.
export function exampleDetails(quote: FinanceQuote) {
  const hasApr = quote.details.some((detail) => detail.key === "Apr");
  return hasApr || quote.apr === null
    ? quote.details
    : [
        ...quote.details,
        {
          key: "Apr",
          label: "APR",
          value: `${quote.apr}% APR`,
          tooltip: null,
        },
      ];
}

export function exampleSummary(quote: FinanceQuote) {
  return exampleDetails(quote)
    .filter((detail) => detail.key !== "FinanceProductName")
    .map((detail) => `${detail.label} ${detail.value}`)
    .join(" · ");
}
