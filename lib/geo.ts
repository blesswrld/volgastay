import type { Listing } from "@/types/listing";
import { MAP_CENTER } from "./constants";

export function isValidLatLng(lat: unknown, lng: unknown): lat is number {
  return (
    typeof lat === "number" &&
    typeof lng === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

export function getListingsMapCenter(listings: Listing[]): [number, number] {
  const valid = listings.filter((l) => isValidLatLng(l.lat, l.lng));
  if (valid.length === 0) return MAP_CENTER;

  const lat = valid.reduce((s, l) => s + l.lat, 0) / valid.length;
  const lng = valid.reduce((s, l) => s + l.lng, 0) / valid.length;

  return isValidLatLng(lat, lng) ? [lat, lng] : MAP_CENTER;
}
