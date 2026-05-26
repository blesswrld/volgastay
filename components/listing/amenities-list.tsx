import type { ComponentType } from "react";
import {
  Wifi,
  Car,
  CookingPot,
  WashingMachine,
  Wind,
  Building2,
  Laptop,
  Sun,
} from "lucide-react";
import type { Amenity } from "@/types/listing";
import { AMENITY_LABELS } from "@/lib/constants";

const ICONS: Record<Amenity, ComponentType<{ className?: string }>> = {
  wifi: Wifi,
  parking: Car,
  kitchen: CookingPot,
  washer: WashingMachine,
  ac: Wind,
  balcony: Sun,
  elevator: Building2,
  workspace: Laptop,
};

export function AmenitiesList({ amenities }: { amenities: Amenity[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {amenities.map((a) => {
        const Icon = ICONS[a];
        return (
          <li key={a} className="flex items-center gap-2 text-sm text-zinc-700">
            <Icon className="h-4 w-4 text-teal-600" aria-hidden />
            {AMENITY_LABELS[a]}
          </li>
        );
      })}
    </ul>
  );
}
