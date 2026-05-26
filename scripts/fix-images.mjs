import fs from "fs";

const path = "data/listings.json";
const listings = JSON.parse(fs.readFileSync(path, "utf8"));

for (const listing of listings) {
  listing.images = [0, 1, 2].map(
    (j) => `https://picsum.photos/seed/${listing.id}-${j}/800/600`,
  );
}

fs.writeFileSync(path, JSON.stringify(listings, null, 2));
console.log("Updated", listings.length, "listings");
