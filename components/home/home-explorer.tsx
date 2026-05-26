"use client";

import { useMemo, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { List, Map as MapIcon } from "lucide-react";
import type { Listing } from "@/types/listing";
import { filterListings } from "@/lib/filters";
import { filtersFromSearchParams } from "@/lib/search-params";
import { ListingCard } from "@/components/listing/listing-card";
import { ListingMapDynamic } from "@/components/map/listing-map-dynamic";
import { FilterPanel } from "@/components/search/filter-panel";
import { SearchBar } from "@/components/search/search-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";

type HomeExplorerProps = {
  allListings: Listing[];
};

function HomeExplorerInner({ allListings }: HomeExplorerProps) {
  const searchParams = useSearchParams();
  const filters = filtersFromSearchParams(searchParams);
  const searchQuery = searchParams.toString();

  const filtered = useMemo(
    () => filterListings(allListings, filters),
    [allListings, filters],
  );

  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<"list" | "map">("list");
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const showMap = isDesktop || mobileView === "map";

  const scrollToCard = useCallback((id: string) => {
    const el = document.getElementById(`listing-card-${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlightedId(id);
    setMobileView("list");
  }, []);

  return (
    <div className="flex flex-col">
      <section className="border-b border-zinc-200 bg-gradient-to-b from-teal-50/80 to-white px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Аренда квартир в Казани
          </h1>
          <p className="mt-2 max-w-xl text-zinc-600">
            {filtered.length} вариантов · карта и фильтры синхронизированы с URL
          </p>
          <div className="mt-6">
            <Suspense fallback={<Skeleton className="h-14 w-full rounded-2xl" />}>
              <SearchBar />
            </Suspense>
          </div>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6">
        <FilterPanel />

        <div className="flex gap-2 lg:hidden">
          <Button
            type="button"
            variant={mobileView === "list" ? "default" : "outline"}
            size="sm"
            className="flex-1 gap-2"
            onClick={() => setMobileView("list")}
          >
            <List className="h-4 w-4" />
            Список
          </Button>
          <Button
            type="button"
            variant={mobileView === "map" ? "default" : "outline"}
            size="sm"
            className="flex-1 gap-2"
            onClick={() => setMobileView("map")}
          >
            <MapIcon className="h-4 w-4" />
            Карта
          </Button>
        </div>

        <div className="grid min-h-[calc(100vh-16rem)] grid-cols-1 gap-0 overflow-hidden rounded-2xl border border-zinc-200 lg:grid-cols-2">
          <div
            className={cn(
              "flex max-h-[70vh] flex-col overflow-y-auto lg:max-h-[calc(100vh-12rem)]",
              mobileView === "map" && "hidden lg:flex",
            )}
          >
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 p-12 text-center">
                <p className="text-lg font-medium text-zinc-900">Ничего не найдено</p>
                <p className="text-sm text-zinc-500">
                  Измените даты, цену или удобства в фильтрах
                </p>
              </div>
            ) : (
              <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {filtered.map((listing, index) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    id={`listing-card-${listing.id}`}
                    priority={index < 2}
                    highlighted={highlightedId === listing.id}
                    searchQuery={searchQuery}
                    onMouseEnter={() => setHighlightedId(listing.id)}
                    onMouseLeave={() => setHighlightedId(null)}
                  />
                ))}
              </div>
            )}
          </div>

          <div
            className={cn(
              "relative min-h-[320px] lg:min-h-0",
              !showMap && "hidden",
            )}
            aria-label="Карта объектов"
          >
            {showMap && (
              <ListingMapDynamic
                listings={filtered}
                highlightedId={highlightedId}
                onMarkerClick={scrollToCard}
                onMarkerHover={setHighlightedId}
                searchQuery={searchQuery}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeExplorer(props: HomeExplorerProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4 p-6">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-14 w-full" />
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/3] w-full" />
            ))}
          </div>
        </div>
      }
    >
      <HomeExplorerInner {...props} />
    </Suspense>
  );
}
