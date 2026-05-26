"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllListings } from "@/data/listings";
import { getListingById } from "@/lib/filters";
import { BookingWizard } from "@/components/booking/booking-wizard";
import { useBookingStore } from "@/store/booking-store";

export default function BookPage() {
  const params = useParams();
  const id = params.id as string;
  const listing = getListingById(getAllListings(), id);
  const setDraft = useBookingStore((s) => s.setDraft);

  useEffect(() => {
    if (listing) {
      setDraft({ listingId: listing.id });
    }
  }, [listing, setDraft]);

  if (!listing) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-zinc-600 mb-4">Объект не найден</p>
        <Link href="/" className="text-teal-700 underline">
          На главную
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Link
        href={`/listing/${listing.id}`}
        className="mb-6 inline-flex items-center gap-1 text-sm text-zinc-600 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        К объекту
      </Link>
      <h1 className="text-2xl font-bold text-zinc-900 mb-8">Бронирование</h1>
      <BookingWizard listing={listing} />
    </div>
  );
}
