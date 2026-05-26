"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Listing } from "@/types/listing";
import { formatRub } from "@/lib/pricing";
import { cn } from "@/lib/utils";

type ListingCardProps = {
  listing: Listing;
  highlighted?: boolean;
  priority?: boolean;
  id?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  searchQuery?: string;
};

export function ListingCard({
  listing,
  highlighted = false,
  priority = false,
  id,
  onMouseEnter,
  onMouseLeave,
  searchQuery = "",
}: ListingCardProps) {
  const href = `/listing/${listing.id}${searchQuery ? `?${searchQuery}` : ""}`;

  return (
    <article
      id={id ?? `listing-card-${listing.id}`}
      className={cn(
        "group scroll-mt-24 overflow-hidden rounded-2xl border bg-white transition-shadow",
        highlighted
          ? "border-teal-500 shadow-md ring-2 ring-teal-500/30"
          : "border-zinc-200 hover:shadow-md",
      )}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Link href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500">
        <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
          <Image
            src={listing.images[0]}
            alt={listing.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="space-y-1 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-zinc-900 line-clamp-1">{listing.title}</h3>
            <span className="flex shrink-0 items-center gap-0.5 text-sm">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden />
              <span>{listing.rating.toFixed(1)}</span>
            </span>
          </div>
          <p className="text-sm text-zinc-500">{listing.district}</p>
          <p className="text-sm text-zinc-600">
            до {listing.guestsMax} гостей · {listing.bedrooms} спальни
          </p>
          <p className="pt-1 text-zinc-900">
            <span className="font-semibold">{formatRub(listing.pricePerNight)}</span>
            <span className="text-zinc-500"> / ночь</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
