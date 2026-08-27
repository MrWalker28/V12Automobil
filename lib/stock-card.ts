import { DealerKitVehicle, VehicleImage } from "@/public/type";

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
}

export function toStockCardVehicle(car: DealerKitVehicle): StockCardVehicle {
  return {
    id: car.id,
    images: car.media.images,
    manufacturer: car.vehicle.manufacturer,
    model: car.vehicle.model,
    year: car.vehicle.year,
    mileage: car.vehicle.mileage,
    bodyType: car.vehicle.body_type,
    colour: car.vehicle.colour,
    price: car.prices.cash.amount,
    engineSize: car.vehicle.engine_size,
    cylinders: car.vehicle.cylinders,
  };
}
