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

export function stockTitle(vehicle: Partial<VehicleDetails>): string {
  const year = String(vehicle.year ?? "").trim();
  const make = clean(vehicle.manufacturer);
  const model = clean(vehicle.model);
  // Remove only a decimal engine capacity. Keep numeric badges like 220i and 4S.
  const derivative = stripSpecSuffix(
    clean(vehicle.derivative).replace(/^\d+\.\d+\s+(?:V\d+\s+)?/i, ""),
  );
  const variant = combine(model, derivative);
  const modelName =
    variant === model ? combine(model, clean(vehicle.trim)) : variant;
  const name = combine(make, modelName).replace(/\b(\d+)s\b/g, "$1S");
  const prefix = /^(19|20)\d{2}$/.test(year) ? year + " " : "";
  return `${prefix}${name || "Vehicle"} | V12 Automobil`;
}
