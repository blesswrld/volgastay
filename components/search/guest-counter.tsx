"use client";

import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type GuestCounterProps = {
  value: number;
  max?: number;
  onChange: (value: number) => void;
};

export function GuestCounter({ value, max = 16, onChange }: GuestCounterProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="font-medium text-zinc-900">Гости</p>
        <p className="text-sm text-zinc-500">Сколько человек поедет</p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Уменьшить число гостей"
          disabled={value <= 1}
          onClick={() => onChange(Math.max(1, value - 1))}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <span className="w-8 text-center font-medium" aria-live="polite">
          {value}
        </span>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Увеличить число гостей"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
