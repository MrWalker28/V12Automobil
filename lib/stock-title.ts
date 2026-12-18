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
const generationCode = /(?:^|\s)\(?(99[12](?:\.[12])?)\)?(?=\s|$)/g;

function porscheGeneration(fields: string[]) {
  const codes = fields.flatMap((field) =>
    Array.from(field.matchAll(generationCode), (match) => match[1]),
  );
  // "991" and "991.2" agree. Conflicting codes cannot identify a guide.
  if (!codes.length) return;
  const mostSpecific = codes.sort((a, b) => b.length - a.length)[0];
  return codes.every((code) => mostSpecific.startsWith(code))
    ? mostSpecific
    : undefined;
}

export function stockIdentity(vehicle: Partial<VehicleDetails>) {
  const year = String(vehicle.year ?? "").trim();
  const make = clean(vehicle.manufacturer);
  const model = clean(vehicle.model);
  const trim = clean(vehicle.trim);
  // Keep numeric badges such as 220i and 4S when stripping engine capacity.
  const derivative = stripSpecSuffix(
    clean(vehicle.derivative).replace(/^\d{1,2}\.\d+\s+(?:V\d+\s+)?/i, ""),
  );
  const fields = [model, derivative, trim];
  const is911 = /^porsche$/i.test(make) && /\b911\b/.test(model);
  const generation = is911 ? porscheGeneration(fields) : undefined;
  const [base, badge, fallback] = is911
    ? fields.map((field) => clean(field.replace(generationCode, " ")))
    : fields;
  const variant = modelWithBadge(base, badge, fallback);
  const modelName = generation
    ? variant.replace(/\b911\b/, `911 (${generation})`)
    : variant;
  const name = combine(make, modelName).replace(/\b(\d+)s\b/g, "$1S");
  const prefix = /^(19|20)\d{2}$/.test(year) ? year + " " : "";
  return { make, model: base, generation, name: prefix + (name || "Vehicle") };
}

export function stockTitle(vehicle: Partial<VehicleDetails>): string {
  return `${stockIdentity(vehicle).name} | V12 Automobil`;
}
