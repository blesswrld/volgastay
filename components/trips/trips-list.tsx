"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Booking } from "@/types/booking";
import { getBookings } from "@/lib/bookings-storage";
import { formatRub } from "@/lib/pricing";
import { formatDateRu } from "@/lib/dates";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Luggage } from "lucide-react";

export function TripsList() {
  const [bookings, setBookings] = useState<Booking[] | null>(null);

  useEffect(() => {
    setBookings(getBookings());
  }, []);

  if (bookings === null) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-zinc-300 bg-white p-12 text-center">
        <Luggage className="h-12 w-12 text-zinc-300" aria-hidden />
        <h2 className="text-lg font-semibold text-zinc-900">Поездок пока нет</h2>
        <p className="max-w-sm text-sm text-zinc-500">
          Забронируйте квартиру — подтверждение сохранится в этом браузере
        </p>
        <Button asChild>
          <Link href="/">Найти жильё</Link>
        </Button>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {bookings.map((booking) => (
        <li
          key={booking.id}
          className="flex flex-col gap-4 overflow-hidden rounded-2xl border border-zinc-200 bg-white sm:flex-row"
        >
          <div className="relative h-48 w-full shrink-0 bg-zinc-100 sm:h-auto sm:w-48">
            <Image
              src={booking.listingImage}
              alt={booking.listingTitle}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 192px"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-3 p-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-teal-700">
                {booking.status === "confirmed" ? "Подтверждено" : booking.status}
              </p>
              <h2 className="text-lg font-semibold text-zinc-900">
                {booking.listingTitle}
              </h2>
              <p className="text-sm text-zinc-600">
                {formatDateRu(booking.checkIn)} — {formatDateRu(booking.checkOut)} ·{" "}
                {booking.guests} гостей · {booking.nights} ноч.
              </p>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <p className="text-lg font-bold text-zinc-900">
                {formatRub(booking.total)}
              </p>
              <Button variant="outline" size="sm" asChild>
                <Link href={`/listing/${booking.listingId}`}>Открыть объект</Link>
              </Button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
