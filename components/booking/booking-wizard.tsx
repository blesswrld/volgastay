"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import type { Listing } from "@/types/listing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GuestCounter } from "@/components/search/guest-counter";
import { AvailabilityCalendar } from "@/components/listing/availability-calendar";
import { PriceSummary } from "@/components/listing/price-summary";
import { useBookingStore } from "@/store/booking-store";
import { calculatePrice } from "@/lib/pricing";
import { isRangeValid } from "@/lib/dates";
import { MIN_NIGHTS } from "@/lib/constants";
import { saveBooking } from "@/lib/bookings-storage";
import type { Booking } from "@/types/booking";
import type { DateRange } from "react-day-picker";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Даты и гости", "Контакты", "Подтверждение"];

type BookingWizardProps = {
  listing: Listing;
};

export function BookingWizard({ listing }: BookingWizardProps) {
  const router = useRouter();
  const { draft, step, setDraft, setStep, reset } = useBookingStore();
  const [range, setRange] = useState<DateRange | undefined>(() => {
    if (draft.checkIn && draft.checkOut) {
      return {
        from: new Date(draft.checkIn),
        to: new Date(draft.checkOut),
      };
    }
    return undefined;
  });
  const [submitting, setSubmitting] = useState(false);

  const checkIn = range?.from?.toISOString().slice(0, 10) ?? draft.checkIn;
  const checkOut = range?.to?.toISOString().slice(0, 10) ?? draft.checkOut;
  const validation = isRangeValid(
    checkIn,
    checkOut,
    listing.blockedDates,
    MIN_NIGHTS,
  );
  const breakdown = calculatePrice(listing.pricePerNight, checkIn, checkOut);

  const goNext = () => {
    if (step === 0) {
      if (!validation.valid) return;
      setDraft({ checkIn, checkOut });
    }
    if (step === 1) {
      if (!draft.guestName.trim() || !draft.guestEmail.trim()) return;
    }
    setStep(Math.min(step + 1, 2));
  };

  const confirmBooking = async () => {
    setSubmitting(true);
    const booking: Booking = {
      id: `book-${Date.now()}`,
      listingId: listing.id,
      listingTitle: listing.title,
      listingImage: listing.images[0],
      checkIn,
      checkOut,
      guests: draft.guests,
      guestName: draft.guestName,
      guestEmail: draft.guestEmail,
      guestPhone: draft.guestPhone,
      nights: breakdown.nights,
      subtotal: breakdown.subtotal,
      cleaningFee: breakdown.cleaningFee,
      serviceFee: breakdown.serviceFee,
      total: breakdown.total,
      createdAt: new Date().toISOString(),
      status: "confirmed",
    };
    saveBooking(booking);
    reset();
    router.push("/trips");
    setSubmitting(false);
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_340px]">
      <div>
        <ol className="mb-8 flex gap-2" aria-label="Шаги бронирования">
          {STEPS.map((label, i) => (
            <li
              key={label}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 text-center text-xs sm:text-sm",
                i <= step ? "text-teal-700" : "text-zinc-400",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium",
                  i < step && "border-teal-600 bg-teal-600 text-white",
                  i === step && "border-teal-600 text-teal-700",
                  i > step && "border-zinc-200",
                )}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <section className="space-y-6" aria-labelledby="step-dates">
            <h2 id="step-dates" className="text-xl font-semibold">
              Даты и гости
            </h2>
            <AvailabilityCalendar
              range={range}
              onRangeChange={setRange}
              blockedDates={listing.blockedDates}
            />
            <GuestCounter
              value={draft.guests}
              max={listing.guestsMax}
              onChange={(g) => setDraft({ guests: g })}
            />
            {!validation.valid && checkIn && checkOut && (
              <p className="text-sm text-red-600" role="alert">
                {validation.reason}
              </p>
            )}
          </section>
        )}

        {step === 1 && (
          <section className="space-y-4" aria-labelledby="step-contact">
            <h2 id="step-contact" className="text-xl font-semibold">
              Контактные данные
            </h2>
            <div>
              <label htmlFor="guestName" className="text-sm font-medium">
                Имя
              </label>
              <Input
                id="guestName"
                value={draft.guestName}
                onChange={(e) => setDraft({ guestName: e.target.value })}
                placeholder="Иван Иванов"
                className="mt-1"
                required
              />
            </div>
            <div>
              <label htmlFor="guestEmail" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="guestEmail"
                type="email"
                value={draft.guestEmail}
                onChange={(e) => setDraft({ guestEmail: e.target.value })}
                placeholder="ivan@example.com"
                className="mt-1"
                required
              />
            </div>
            <div>
              <label htmlFor="guestPhone" className="text-sm font-medium">
                Телефон
              </label>
              <Input
                id="guestPhone"
                type="tel"
                value={draft.guestPhone}
                onChange={(e) => setDraft({ guestPhone: e.target.value })}
                placeholder="+7 900 000-00-00"
                className="mt-1"
              />
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="space-y-4" aria-labelledby="step-confirm">
            <h2 id="step-confirm" className="text-xl font-semibold">
              Подтверждение
            </h2>
            <p className="text-sm text-zinc-600">
              Оплата демонстрационная — бронь сохранится локально в браузере.
            </p>
            <div className="rounded-xl border border-zinc-200 p-4 text-sm space-y-2">
              <p>
                <strong>Гость:</strong> {draft.guestName}
              </p>
              <p>
                <strong>Email:</strong> {draft.guestEmail}
              </p>
              <p>
                <strong>Телефон:</strong> {draft.guestPhone || "—"}
              </p>
              <p>
                <strong>Даты:</strong> {checkIn} → {checkOut}
              </p>
              <p>
                <strong>Гостей:</strong> {draft.guests}
              </p>
            </div>
          </section>
        )}

        <div className="mt-8 flex gap-3">
          {step > 0 && (
            <Button variant="outline" onClick={() => setStep(step - 1)}>
              Назад
            </Button>
          )}
          {step < 2 ? (
            <Button
              className="flex-1"
              onClick={goNext}
              disabled={step === 0 && !validation.valid}
            >
              Далее
            </Button>
          ) : (
            <Button
              className="flex-1"
              onClick={confirmBooking}
              disabled={submitting}
            >
              {submitting ? "Сохранение…" : "Подтвердить бронь"}
            </Button>
          )}
        </div>
      </div>

      <aside className="rounded-2xl border border-zinc-200 bg-white p-4 h-fit lg:sticky lg:top-24">
        <div className="relative mb-4 aspect-video overflow-hidden rounded-xl bg-zinc-100">
          <Image
            src={listing.images[0]}
            alt={listing.title}
            fill
            className="object-cover"
            sizes="340px"
          />
        </div>
        <h3 className="font-semibold text-zinc-900">{listing.title}</h3>
        <p className="text-sm text-zinc-500 mb-4">{listing.district}</p>
        <PriceSummary breakdown={breakdown} />
      </aside>
    </div>
  );
}
