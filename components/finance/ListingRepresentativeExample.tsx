import { cn } from "@/lib/utils";
import { BROKER_STATEMENT } from "@/lib/compliance";
import { exampleSummary } from "@/lib/finance-example";
import type { FinanceQuote } from "@/lib/codeweavers";
import type { DealerKitVehicle } from "@/public/type";

// Compliance: any page listing monthly payments needs a representative example
// that is visible without a click. It is built from the live quote for the
// mid-priced car among those listed, so the figures match the cards.
export default function ListingRepresentativeExample({
  cars,
  quotes,
  className,
}: {
  cars: DealerKitVehicle[];
  quotes: Record<string, FinanceQuote>;
  className?: string;
}) {
  const quoted = cars
    .filter((car) => quotes[car.id])
    .sort((a, b) => a.prices.cash.amount - b.prices.cash.amount);
  const car = quoted[Math.floor(quoted.length / 2)];
  if (!car) return null;

  const { year, manufacturer, model } = car.vehicle;

  return (
    <aside
      className={cn(
        "rounded-lg border border-white/15 bg-white/5 p-5 font-serif text-sm leading-relaxed text-bianco/85",
        className,
      )}
    >
      <p className="font-bold text-bianco">
        Representative example: {year} {manufacturer} {model}
      </p>
      <p className="mt-1">
        {exampleSummary(quotes[car.id])}. {BROKER_STATEMENT}. Subject to status
        and eligibility.
      </p>
    </aside>
  );
}
