import type { VehicleDetails } from "@/public/type";
import { stripSpecSuffix } from "@/lib/stock-card";

function clean(value?: string) {
  const text =
    typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
  return /^(?:n\/?a|null|undefined|-)$/i.test(text) ? "" : text;
}

// DealerKit sometimes includes the model within the derivative (RS Q8 Vorsprung).
// Match whole words so a 911 is not confused with a longer model number.
function combine(name: string, detail: string) {
  if (!name || !detail) return name || detail;
  const left = " " + name.toLowerCase() + " ";
  const right = " " + detail.toLowerCase() + " ";
  if (left.includes(right)) return name;
  if (right.includes(left)) return detail;
  return name + " " + detail;
}

function modelWithBadge(model: string, derivative: string, trim: string) {
  const variant = combine(model, derivative);
  return variant === model ? combine(model, trim) : variant;
}

// DealerKit can split "991 4S" (trim) and "Targa 4S" (derivative).
// Keep a generation supplied by the feed, never infer it from registration year.
const generationCode = /(?:^|\s)\(?(99[12](?:\.[12])?)\)?(?=\s|$)/;

function porsche911Name(model: string, derivative: string, trim: string) {
  const fields = [model, derivative, trim];
  const code = fields
    .map((field) => field.match(generationCode)?.[1])
    .find(Boolean);
  if (!code) return modelWithBadge(model, derivative, trim);

  const [base, badge, fallback] = fields.map((field) =>
    field.replace(generationCode, "").trim(),
  );
  return modelWithBadge(base, badge, fallback).replace(
    /\b911\b/,
    `911 (${code})`,
  );
}

export function stockTitle(vehicle: Partial<VehicleDetails>): string {
  const year = String(vehicle.year ?? "").trim();
  const make = clean(vehicle.manufacturer);
  const model = clean(vehicle.model);
  const trim = clean(vehicle.trim);
  // Keep badges like 220i, 4S and 991.2 when stripping engine capacity.
  const derivative = stripSpecSuffix(
    clean(vehicle.derivative).replace(/^\d{1,2}\.\d+\s+(?:V\d+\s+)?/i, ""),
  );
  const modelName =
    /^porsche$/i.test(make) && /\b911\b/.test(model)
      ? porsche911Name(model, derivative, trim)
      : modelWithBadge(model, derivative, trim);
  const name = combine(make, modelName).replace(/\b(\d+)s\b/g, "$1S");
  const prefix = /^(19|20)\d{2}$/.test(year) ? year + " " : "";
  return `${prefix}${name || "Vehicle"} | V12 Automobil`;
}
