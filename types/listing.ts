export type Amenity =
  | "wifi"
  | "parking"
  | "kitchen"
  | "washer"
  | "ac"
  | "balcony"
  | "elevator"
  | "workspace";

export type Host = {
  name: string;
  avatar: string;
  responseTime: string;
};

export type Review = {
  id: string;
  author: string;
  date: string;
  rating: number;
  text: string;
};

export type Listing = {
  id: string;
  slug: string;
  title: string;
  description: string;
  district: string;
  lat: number;
  lng: number;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  guestsMax: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: Amenity[];
  images: string[];
  blockedDates: string[];
  host: Host;
  reviews: Review[];
};
