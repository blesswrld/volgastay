import type { Listing } from "@/types/listing";
import type { SearchFilters } from "@/types/search";
import { rangeOverlapsBlocked } from "./dates";

export function filterListings(
  listings: Listing[],
  filters: SearchFilters,
): Listing[] {
  let result = listings.filter((listing) => {
    if (filters.guests > listing.guestsMax) return false;
    if (listing.pricePerNight < filters.priceMin) return false;
    if (listing.pricePerNight > filters.priceMax) return false;

    if (filters.amenities.length > 0) {
      const hasAll = filters.amenities.every((a) =>
        listing.amenities.includes(a),
      );
      if (!hasAll) return false;
    }

    if (filters.checkIn && filters.checkOut) {
      if (
        rangeOverlapsBlocked(
          filters.checkIn,
          filters.checkOut,
          listing.blockedDates,
        )
      ) {
        return false;
      }
    }

    return true;
  });

  switch (filters.sort) {
    case "price_asc":
      result = [...result].sort((a, b) => a.pricePerNight - b.pricePerNight);
      break;
    case "price_desc":
      result = [...result].sort((a, b) => b.pricePerNight - a.pricePerNight);
      break;
    case "rating_desc":
    default:
      result = [...result].sort((a, b) => b.rating - a.rating);
      break;
  }

  return result;
}

export function getListingById(
  listings: Listing[],
  id: string,
): Listing | undefined {
  return listings.find((l) => l.id === id || l.slug === id);
}
