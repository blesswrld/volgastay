import type { Listing } from "@/types/listing";
import listingsJson from "./listings.json";

export const listings: Listing[] = listingsJson as Listing[];

export function getAllListings(): Listing[] {
  return listings;
}
