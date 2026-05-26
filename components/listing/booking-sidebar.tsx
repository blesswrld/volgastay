"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import type { Listing } from "@/types/listing";
import type { DateRange } from "react-day-picker";
import { AvailabilityCalendar } from "@/components/listing/availability-calendar";
import { PriceSummary } from "@/components/listing/price-summary";
import { GuestCounter } from "@/components/search/guest-counter";
import { Button } from "@/components/ui/button";
import { calculatePrice, formatRub } from "@/lib/pricing";
import { isRangeValid } from "@/lib/dates";
import { MIN_NIGHTS } from "@/lib/constants";
import { useBookingStore } from "@/store/booking-store";

type BookingSidebarProps = {
  listing: Listing;
};

export function BookingSidebar({ listing }: BookingSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setDraft = useBookingStore((s) => s.setDraft);

  const [range, setRange] = useState<DateRange | undefined>(() => {
    const checkIn = searchParams.get("checkIn");
    const checkOut = searchParams.get("checkOut");
    if (checkIn && checkOut) {
      return { from: new Date(checkIn), to: new Date(checkOut) };
    }
    return undefined;
  });
  const [guests, setGuests] = useState(
    Number(searchParams.get("guests")) || 1,
  );

  const checkIn = range?.from?.toISOString().slice(0, 10) ?? "";
  const checkOut = range?.to?.toISOString().slice(0, 10) ?? "";
  const validation = isRangeValid(
    checkIn,
    checkOut,
    listing.blockedDates,
    MIN_NIGHTS,
  );
  const breakdown = calculatePrice(listing.pricePerNight, checkIn, checkOut);

  const handleBook = () => {
    if (!validation.valid) return;
    setDraft({
      listingId: listing.id,
      checkIn,
      checkOut,
      guests,
      guestName: "",
      guestEmail: "",
      guestPhone: "",
    });
    router.push(`/listing/${listing.id}/book`);
  };

  return (
    <aside className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg lg:sticky lg:top-24">
      <p className="text-2xl font-bold text-zinc-900">
        {formatRub(listing.pricePerNight)}
        <span className="text-base font-normal text-zinc-500"> / ночь</span>
      </p>

      <div className="mt-4 space-y-4">
        <AvailabilityCalendar
          range={range}
          onRangeChange={setRange}
          blockedDates={listing.blockedDates}
        />
        <GuestCounter
          value={guests}
          max={listing.guestsMax}
          onChange={setGuests}
        />
        <PriceSummary breakdown={breakdown} compact />
        {!validation.valid && checkIn && checkOut && (
          <p className="text-sm text-red-600" role="alert">
            {validation.reason}
          </p>
        )}
        <Button
          className="w-full"
          disabled={!validation.valid || guests > listing.guestsMax}
          onClick={handleBook}
        >
          Забронировать
        </Button>
      </div>
    </aside>
  );
}
