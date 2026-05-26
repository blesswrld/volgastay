"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AMENITY_LABELS } from "@/lib/constants";
import { filtersFromSearchParams, filtersToSearchParams } from "@/lib/search-params";
import type { Amenity } from "@/types/listing";
import type { SortOption } from "@/types/search";

const ALL_AMENITIES: Amenity[] = [
  "wifi",
  "parking",
  "kitchen",
  "washer",
  "ac",
  "balcony",
  "elevator",
  "workspace",
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "rating_desc", label: "По рейтингу" },
  { value: "price_asc", label: "Цена ↑" },
  { value: "price_desc", label: "Цена ↓" },
];

export function FilterPanel() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = filtersFromSearchParams(searchParams);
  const [open, setOpen] = useState(false);
  const [local, setLocal] = useState(filters);

  const toggleAmenity = (a: Amenity) => {
    setLocal((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(a)
        ? prev.amenities.filter((x) => x !== a)
        : [...prev.amenities, a],
    }));
  };

  const apply = () => {
    router.push(`/?${filtersToSearchParams(local).toString()}`);
    setOpen(false);
  };

  const reset = () => {
    const cleared = { ...local, amenities: [], priceMin: 0, priceMax: 25000, sort: "rating_desc" as SortOption };
    setLocal(cleared);
    router.push(`/?${filtersToSearchParams(cleared).toString()}`);
    setOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="hidden lg:flex flex-wrap gap-2">
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => {
              const next = { ...filters, sort: opt.value };
              router.push(`/?${filtersToSearchParams(next).toString()}`);
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-full"
          >
            <Badge variant={filters.sort === opt.value ? "active" : "outline"}>
              {opt.label}
            </Badge>
          </button>
        ))}
      </div>

      <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (v) setLocal(filters); }}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            <SlidersHorizontal className="h-4 w-4" />
            Фильтры
            {filters.amenities.length > 0 && (
              <span className="rounded-full bg-teal-600 px-1.5 text-xs text-white">
                {filters.amenities.length}
              </span>
            )}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Фильтры</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div>
              <p className="mb-2 text-sm font-medium">Сортировка</p>
              <div className="flex flex-wrap gap-2">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setLocal((p) => ({ ...p, sort: opt.value }))}
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-full"
                  >
                    <Badge variant={local.sort === opt.value ? "active" : "outline"}>
                      {opt.label}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium">
                Цена за ночь: {local.priceMin} — {local.priceMax} ₽
              </p>
              <div className="flex gap-4">
                <label className="flex-1 text-sm">
                  От
                  <input
                    type="range"
                    min={0}
                    max={20000}
                    step={500}
                    value={local.priceMin}
                    onChange={(e) =>
                      setLocal((p) => ({ ...p, priceMin: Number(e.target.value) }))
                    }
                    className="mt-1 w-full accent-teal-600"
                  />
                </label>
                <label className="flex-1 text-sm">
                  До
                  <input
                    type="range"
                    min={3000}
                    max={25000}
                    step={500}
                    value={local.priceMax}
                    onChange={(e) =>
                      setLocal((p) => ({ ...p, priceMax: Number(e.target.value) }))
                    }
                    className="mt-1 w-full accent-teal-600"
                  />
                </label>
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium">Удобства</p>
              <div className="flex flex-wrap gap-2">
                {ALL_AMENITIES.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => toggleAmenity(a)}
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-full"
                  >
                    <Badge
                      variant={local.amenities.includes(a) ? "active" : "outline"}
                    >
                      {AMENITY_LABELS[a]}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={reset}>
                Сбросить
              </Button>
              <Button className="flex-1" onClick={apply}>
                Применить
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
