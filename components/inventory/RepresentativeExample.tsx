"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FinanceQuote } from "@/lib/codeweavers";
import { BROKER_STATEMENT } from "@/lib/compliance";

const currency = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

// Compliance: the representative example must sit next to the monthly payment
// and can't be hidden behind a click, so a one-line summary is always visible
// and the dropdown only holds the full breakdown table. The quote shown here
// should be the one returned by representativeQuote().
export default function RepresentativeExample({
  quote,
}: {
  quote: FinanceQuote;
}) {
  const [open, setOpen] = useState(false);

  const hasApr = quote.details.some((detail) => detail.key === "Apr");
  const details =
    hasApr || quote.apr === null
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
  const summary = details
    .filter((detail) => detail.key !== "FinanceProductName")
    .map((detail) => `${detail.label} ${detail.value}`)
    .join(" · ");

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group flex items-center gap-1.5 font-serif text-md text-muted transition-colors hover:text-rosso"
      >
        <span>
          <span className="font-bold text-bianco">
            {currency.format(quote.regularPayment ?? 0)}
          </span>{" "}
          / month
          {quote.apr !== null && (
            <>
              {" "}
              · {quote.apr}% APR
              {quote.isRepresentativeExample && " Representative"}
            </>
          )}
        </span>
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 transition-transform duration-300",
            open && "rotate-180 text-rosso",
          )}
        />
      </button>

      <p className="mt-2 font-serif text-xs leading-relaxed text-muted/70">
        <span className="font-semibold text-muted">
          Representative example:
        </span>{" "}
        {summary}. {BROKER_STATEMENT}. Subject to status and eligibility.
      </p>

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
            {details.map((detail) => (
              <div
                key={detail.key}
                className="flex items-center justify-between gap-4 py-2"
              >
                <dt className="text-muted/70">{detail.label}</dt>
                <dd className="text-right font-bold text-bianco">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
          <a
            href="#finance"
            className="mt-2 inline-block font-serif text-xs text-bianco underline underline-offset-2 transition-colors hover:text-rosso"
          >
            Calculate your finance
          </a>
        </div>
      </div>
    </div>
  );
}
