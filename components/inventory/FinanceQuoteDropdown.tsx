"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FinanceQuote } from "@/lib/codeweavers";
import PoweredBy from "@/components/finance/PoweredBy";

const currency = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

export default function FinanceQuoteDropdown({
  quote,
}: {
  quote: FinanceQuote;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group flex items-center gap-1.5 font-serif text-sm text-muted transition-colors hover:text-rosso"
      >
        From {currency.format(quote.regularPayment ?? 0)} / month
        <ChevronDown
          className={cn(
            "size-3.5 transition-transform duration-300",
            open && "rotate-180 text-rosso",
          )}
        />
      </button>

      <div
        className={cn(
          "grid transition-all duration-300 ease-out",
          open
            ? "mt-3 grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <dl className="divide-y divide-white/10 rounded-lg border border-white/10 bg-white/5 px-4 font-serif text-sm">
            {quote.details.map((detail) => (
              <div
                key={detail.key}
                title={detail.tooltip ?? undefined}
                className="flex items-center justify-between gap-4 py-2"
              >
                <dt className="text-muted/70">{detail.label}</dt>
                <dd className="text-right font-bold text-bianco">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="font-serif text-xs text-muted/70">
              {quote.isRepresentativeExample
                ? "Representative example. "
                : ""}
              Subject to status and eligibility.{" "}
              <a
                href="#finance"
                className="text-bianco underline underline-offset-2 transition-colors hover:text-rosso"
              >
                Calculate your finance
              </a>
            </p>
            <PoweredBy lender={quote.lender} />
          </div>
        </div>
      </div>
    </div>
  );
}
