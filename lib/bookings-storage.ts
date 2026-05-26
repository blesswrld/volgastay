import type { Booking } from "@/types/booking";

const STORAGE_KEY = "volgastay_bookings";

export function getBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Booking[];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking): void {
  const existing = getBookings();
  existing.unshift(booking);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

export function getBookingById(id: string): Booking | undefined {
  return getBookings().find((b) => b.id === id);
}
