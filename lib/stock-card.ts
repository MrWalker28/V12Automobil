import { DealerKitVehicle, VehicleImage } from "@/public/type";
import type { FinanceQuote } from "@/lib/codeweavers";

const MAX_CARD_PHOTOS = 10;

export interface StockCardVehicle {
  id: string;
  images: VehicleImage[];
  manufacturer: string;
  model: string;
  year: number;
  mileage: number;
  bodyType: string;
  colour: string;
  price: number;
  engineSize: number;
  cylinders: number;
  financeQuote: FinanceQuote | null;
}

// DealerKit's `derivative` is a free-text spec string pulled straight from
// the trade feed (e.g. "4.0 RS Q8 Vorsprung TFSI MHEV Quattro Auto 4WD
// 5dr")  everything except the engine/trim badge is noise for display
// purposes, so this strips the leading engine size and the trailing
// transmission/drivetrain/fuel/door-count tokens to recover just the badge
// (e.g. "RS Q8 Vorsprung").
const LEADING_ENGINE = /^\d+(\.\d+)?\s*(V\d+\s+)?/i;
const TRAILING_SPEC_TOKEN =
  /(\s*\(\d+\s*ps\)|\s*\(s\/s\)|\s*Euro\s*\d+|\s*\d+WD|\s*Semi-Auto|\s*Auto|\s*Manual|\s*CVT|\s*MHEV|\s*PHEV|\s*BEV|\s*Petrol|\s*Diesel|\s*Hybrid|\s*TFSI|\s*TDI|\s*TSI|\s*Quattro|\s*\d+dr)$/i;

export function stripSpecSuffix(badge: string): string {
  let previous: string;
  do {
    previous = badge;
    badge = badge.replace(TRAILING_SPEC_TOKEN, "");
  } while (badge !== previous);

  return badge.trim();
}

/** Full model name including trim (e.g. "X4 M40i", "RS Q8 Vorsprung") rather than just the bare model line DealerKit groups stock under (e.g. "X4", "Q8"). */
function fullModelName(vehicle: DealerKitVehicle["vehicle"]): string {
  const badge = stripSpecSuffix(
    (vehicle.derivative || "").replace(LEADING_ENGINE, ""),
  );
  if (badge) {
    return badge.toLowerCase().includes(vehicle.model.toLowerCase())
      ? badge
      : `${vehicle.model} ${badge}`;
  }
  return vehicle.trim ? `${vehicle.model} ${vehicle.trim}` : vehicle.model;
}

export function toStockCardVehicle(
  car: DealerKitVehicle,
  financeQuote: FinanceQuote | null = null,
): StockCardVehicle {
  return {
    id: car.id,
    // Send only the slides the card displays. Keep the full gallery untouched.
    images: [...car.media.images]
      .sort((a, b) => a.order - b.order)
      .slice(0, MAX_CARD_PHOTOS),
    manufacturer: car.vehicle.manufacturer,
    model: fullModelName(car.vehicle),
    year: car.vehicle.year,
    mileage: car.vehicle.mileage,
    bodyType: car.vehicle.body_type,
    colour: car.vehicle.colour,
    price: car.prices.cash.amount,
    engineSize: car.vehicle.engine_size,
    cylinders: car.vehicle.cylinders,
    financeQuote,
  };
}
