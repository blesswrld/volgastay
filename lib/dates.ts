import {
  addDays,
  differenceInCalendarDays,
  eachDayOfInterval,
  format,
  isBefore,
  isSameDay,
  parseISO,
  startOfDay,
} from "date-fns";
import { ru } from "date-fns/locale";

export function formatDateRu(date: Date | string, pattern = "d MMM yyyy"): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, pattern, { locale: ru });
}

export function formatShort(date: string): string {
  if (!date) return "";
  return formatDateRu(date, "d MMM");
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const n = differenceInCalendarDays(parseISO(checkOut), parseISO(checkIn));
  return Math.max(0, n);
}

export function datesInRange(checkIn: string, checkOut: string): Date[] {
  if (!checkIn || !checkOut) return [];
  const end = addDays(parseISO(checkOut), -1);
  if (isBefore(end, parseISO(checkIn))) return [];
  return eachDayOfInterval({ start: parseISO(checkIn), end });
}

export function rangeOverlapsBlocked(
  checkIn: string,
  checkOut: string,
  blockedDates: string[],
): boolean {
  const stayDates = datesInRange(checkIn, checkOut);
  const blocked = new Set(blockedDates);
  return stayDates.some((d) => blocked.has(format(d, "yyyy-MM-dd")));
}

export function isDateBlocked(date: Date, blockedDates: string[]): boolean {
  const key = format(date, "yyyy-MM-dd");
  return blockedDates.includes(key);
}

export function isRangeValid(
  checkIn: string,
  checkOut: string,
  blockedDates: string[],
  minNights = 2,
): { valid: boolean; reason?: string } {
  if (!checkIn || !checkOut) {
    return { valid: false, reason: "Выберите даты заезда и выезда" };
  }
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < minNights) {
    return { valid: false, reason: `Минимум ${minNights} ночи` };
  }
  if (rangeOverlapsBlocked(checkIn, checkOut, blockedDates)) {
    return { valid: false, reason: "Выбранные даты заняты" };
  }
  const today = startOfDay(new Date());
  if (isBefore(parseISO(checkIn), today) && !isSameDay(parseISO(checkIn), today)) {
    return { valid: false, reason: "Дата заезда в прошлом" };
  }
  return { valid: true };
}
