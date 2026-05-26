"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BookingDraft } from "@/types/booking";

type BookingStore = {
  draft: BookingDraft;
  step: number;
  setDraft: (partial: Partial<BookingDraft>) => void;
  setStep: (step: number) => void;
  reset: () => void;
};

const emptyDraft: BookingDraft = {
  listingId: "",
  checkIn: "",
  checkOut: "",
  guests: 1,
  guestName: "",
  guestEmail: "",
  guestPhone: "",
};

export const useBookingStore = create<BookingStore>()(
  persist(
    (set) => ({
      draft: emptyDraft,
      step: 0,
      setDraft: (partial) =>
        set((state) => ({ draft: { ...state.draft, ...partial } })),
      setStep: (step) => set({ step }),
      reset: () => set({ draft: emptyDraft, step: 0 }),
    }),
    { name: "volgastay_booking_draft" },
  ),
);
