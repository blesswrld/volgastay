"use client";

import { DayPicker, type DateRange } from "react-day-picker";
import { ru } from "date-fns/locale";
import { isDateBlocked } from "@/lib/dates";
import { MIN_NIGHTS } from "@/lib/constants";
type AvailabilityCalendarProps = {
  range?: DateRange;
  onRangeChange: (range: DateRange | undefined) => void;
  blockedDates: string[];
  minNights?: number;
};

export function AvailabilityCalendar({
  range,
  onRangeChange,
  blockedDates,
}: AvailabilityCalendarProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <DayPicker
      mode="range"
      selected={range}
      onSelect={onRangeChange}
      locale={ru}
      numberOfMonths={1}
      disabled={(date) =>
        date < today || isDateBlocked(date, blockedDates)
      }
      modifiers={{
        blocked: (date) => isDateBlocked(date, blockedDates),
      }}
      modifiersClassNames={{
        blocked: "line-through opacity-40",
      }}
      classNames={{
        root: "rdp-root text-sm",
        day_button: "rounded-lg hover:bg-teal-50 focus-visible:ring-2 focus-visible:ring-teal-500",
        selected: "bg-teal-600 text-white hover:bg-teal-700",
        range_start: "rounded-l-lg",
        range_end: "rounded-r-lg",
        range_middle: "bg-teal-100 text-teal-900",
        today: "font-bold text-teal-700",
        disabled: "opacity-30 cursor-not-allowed",
      }}
      footer={
        <p className="mt-2 text-xs text-zinc-500">
          Минимум {MIN_NIGHTS} ночи. Зачёркнутые даты заняты.
        </p>
      }
    />
  );
}
