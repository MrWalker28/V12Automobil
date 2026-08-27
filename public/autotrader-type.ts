export interface AutotraderStockListResponse {
  results: AutotraderStockItem[];
  totalResults: number;
}

export type AutotraderLifecycleState =
  | "DUE_IN"
  | "FORECOURT"
  | "SALE_IN_PROGRESS"
  | "SOLD"
  | "WASTEBIN"
  | "DELETED";

export interface AutotraderStockItem {
  vehicle: {
    make: string;
    model: string;
    derivative: string;
    generation?: string | null;
    colour?: string | null;
    registration?: string | null;
    odometerReadingMiles?: number | null;
    fuelType?: string | null;
    transmissionType?: string | null;
    bodyType?: string | null;
    yearOfManufacture?: string | null;
    engineCapacityCC?: number | null;
    cylinders?: number | null;
  };
  adverts: {
    soldPrice?: { amountGBP: number | null };
    forecourtPrice?: { amountGBP: number | null };
  };
  media: {
    images: { imageId?: string; href: string }[];
    video?: { href: string | null };
  };
  metadata: {
    stockId: string;
    lifecycleState: AutotraderLifecycleState;
    lastUpdated: string;
  };
}
