import { APP_NAME, CITY } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-zinc-500 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {APP_NAME} — демо-портфолио аренды в {CITY}
        </p>
        <p>Данные и бронирования — mock, без реальной оплаты</p>
      </div>
    </footer>
  );
}
