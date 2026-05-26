import type { Amenity } from "./listing";

export type SortOption = "price_asc" | "price_desc" | "rating_desc";

export type SearchFilters = {
  city: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  priceMin: number;
  priceMax: number;
  amenities: Amenity[];
  sort: SortOption;
};

export const DEFAULT_FILTERS: SearchFilters = {
  city: "Казань",
  checkIn: "",
  checkOut: "",
  guests: 1,
  priceMin: 0,
  priceMax: 25000,
  amenities: [],
  sort: "rating_desc",
};
