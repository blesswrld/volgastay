import { HomeExplorer } from "@/components/home/home-explorer";
import { getAllListings } from "@/data/listings";

export default function HomePage() {
  const listings = getAllListings();

  return <HomeExplorer allListings={listings} />;
}
