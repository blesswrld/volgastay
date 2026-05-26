"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Calendar, MapPin, Users } from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { GuestCounter } from "@/components/search/guest-counter";
import { AvailabilityCalendar } from "@/components/listing/availability-calendar";
import { filtersFromSearchParams, filtersToSearchParams } from "@/lib/search-params";
import { formatShort } from "@/lib/dates";
import { CITY } from "@/lib/constants";
import type { DateRange } from "react-day-picker";

type SearchBarProps = {
  compact?: boolean;
  className?: string;
};

export function SearchBar({ compact = false, className = "" }: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = filtersFromSearchParams(searchParams);

  const [open, setOpen] = useState(false);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [localGuests, setLocalGuests] = useState(filters.guests);
  const [range, setRange] = useState<DateRange | undefined>(() => {
    if (filters.checkIn && filters.checkOut) {
      return {
        from: new Date(filters.checkIn),
        to: new Date(filters.checkOut),
      };
    }
    return undefined;
  });

  const applySearch = useCallback(() => {
    const next = { ...filters, guests: localGuests };
    if (range?.from) {
      next.checkIn = range.from.toISOString().slice(0, 10);
    }
    if (range?.to) {
      next.checkOut = range.to.toISOString().slice(0, 10);
    }
    const params = filtersToSearchParams(next);
    router.push(`/?${params.toString()}`);
    setOpen(false);
    setGuestsOpen(false);
  }, [filters, localGuests, range, router]);

  const dateLabel =
    range?.from && range?.to
      ? `${formatShort(range.from.toISOString().slice(0, 10))} — ${formatShort(range.to.toISOString().slice(0, 10))}`
      : "Даты";

  return (
    <div
      className={`flex flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm sm:flex-row sm:items-center ${className}`}
      role="search"
    >
      <div className="flex flex-1 items-center gap-2 rounded-xl px-3 py-2 text-sm text-zinc-600">
        <MapPin className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
        <span className="font-medium text-zinc-900">{CITY}</span>
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex flex-1 items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <Calendar className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
            <span className={range?.from ? "text-zinc-900" : "text-zinc-500"}>
              {dateLabel}
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-auto max-w-none p-0" align="start">
          <div className="p-4">
            <AvailabilityCalendar
              range={range}
              onRangeChange={setRange}
              blockedDates={[]}
            />
          </div>
        </PopoverContent>
      </Popover>

      <Popover open={guestsOpen} onOpenChange={setGuestsOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex flex-1 items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <Users className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
            <span className="text-zinc-900">
              {localGuests} {localGuests === 1 ? "гость" : localGuests < 5 ? "гостя" : "гостей"}
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent align="end">
          <GuestCounter value={localGuests} onChange={setLocalGuests} />
        </PopoverContent>
      </Popover>

      {!compact && (
        <Button type="button" className="sm:shrink-0" onClick={applySearch}>
          Найти
        </Button>
      )}
    </div>
  );
}
