import { CLEANING_FEE, SERVICE_FEE_RATE } from "./constants";
import { nightsBetween } from "./dates";

export type PriceBreakdown = {
  nights: number;
  pricePerNight: number;
  subtotal: number;
  cleaningFee: number;
  serviceFee: number;
  total: number;
};

export function calculatePrice(
  pricePerNight: number,
  checkIn: string,
  checkOut: string,
): PriceBreakdown {
  const nights = nightsBetween(checkIn, checkOut);
  const subtotal = pricePerNight * nights;
  const cleaningFee = nights > 0 ? CLEANING_FEE : 0;
  const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE);
  const total = subtotal + cleaningFee + serviceFee;

  return {
    nights,
    pricePerNight,
    subtotal,
    cleaningFee,
    serviceFee,
    total,
  };
}

export function formatRub(amount: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(amount);
}
