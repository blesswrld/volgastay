import type { PriceBreakdown } from "@/lib/pricing";
import { formatRub } from "@/lib/pricing";

type PriceSummaryProps = {
  breakdown: PriceBreakdown;
  compact?: boolean;
};

export function PriceSummary({ breakdown, compact = false }: PriceSummaryProps) {
  if (breakdown.nights === 0) {
    return (
      <p className="text-sm text-zinc-500">Выберите даты, чтобы увидеть стоимость</p>
    );
  }

  return (
    <div className={compact ? "space-y-2 text-sm" : "space-y-3"}>
      <div className="flex justify-between gap-4">
        <span className="text-zinc-600">
          {formatRub(breakdown.pricePerNight)} × {breakdown.nights} ноч.
        </span>
        <span>{formatRub(breakdown.subtotal)}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-zinc-600">Уборка</span>
        <span>{formatRub(breakdown.cleaningFee)}</span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-zinc-600">Сервисный сбор</span>
        <span>{formatRub(breakdown.serviceFee)}</span>
      </div>
      <div className="flex justify-between gap-4 border-t border-zinc-200 pt-3 font-semibold text-zinc-900">
        <span>Итого</span>
        <span>{formatRub(breakdown.total)}</span>
      </div>
    </div>
  );
}
