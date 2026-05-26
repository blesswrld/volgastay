import type { Metadata } from "next";
import { TripsList } from "@/components/trips/trips-list";

export const metadata: Metadata = {
  title: "Мои поездки",
  description: "Список бронирований, сохранённых локально в браузере",
};

export default function TripsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-zinc-900 mb-2">Мои поездки</h1>
      <p className="text-sm text-zinc-500 mb-8">
        Данные хранятся в localStorage этого устройства
      </p>
      <TripsList />
    </div>
  );
}
