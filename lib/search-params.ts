import type { Amenity } from "@/types/listing";
import {
  DEFAULT_FILTERS,
  type SearchFilters,
  type SortOption,
} from "@/types/search";

const AMENITIES: Amenity[] = [
  "wifi",
  "parking",
  "kitchen",
  "washer",
  "ac",
  "balcony",
  "elevator",
  "workspace",
];

function parseAmenities(value: string | null): Amenity[] {
  if (!value) return [];
  return value
    .split(",")
    .filter((a): a is Amenity => AMENITIES.includes(a as Amenity));
}

function parseSort(value: string | null): SortOption {
  if (value === "price_asc" || value === "price_desc" || value === "rating_desc") {
    return value;
  }
  return DEFAULT_FILTERS.sort;
}

export function filtersFromSearchParams(
  params: URLSearchParams | Readonly<URLSearchParams>,
): SearchFilters {
  return {
    city: params.get("city") || DEFAULT_FILTERS.city,
    checkIn: params.get("checkIn") || "",
    checkOut: params.get("checkOut") || "",
    guests: Math.max(1, Number(params.get("guests")) || 1),
    priceMin: Number(params.get("priceMin")) || DEFAULT_FILTERS.priceMin,
    priceMax: Number(params.get("priceMax")) || DEFAULT_FILTERS.priceMax,
    amenities: parseAmenities(params.get("amenities")),
    sort: parseSort(params.get("sort")),
  };
}

export function filtersToSearchParams(filters: SearchFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.city) params.set("city", filters.city);
  if (filters.checkIn) params.set("checkIn", filters.checkIn);
  if (filters.checkOut) params.set("checkOut", filters.checkOut);
  if (filters.guests > 1) params.set("guests", String(filters.guests));
  if (filters.priceMin > 0) params.set("priceMin", String(filters.priceMin));
  if (filters.priceMax < 25000) params.set("priceMax", String(filters.priceMax));
  if (filters.amenities.length > 0) {
    params.set("amenities", filters.amenities.join(","));
  }
  if (filters.sort !== "rating_desc") params.set("sort", filters.sort);
  return params;
}
