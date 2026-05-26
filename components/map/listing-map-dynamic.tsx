"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import type { ComponentProps } from "react";
import type { ListingMap } from "./listing-map";

const Map = dynamic(
  () => import("./listing-map").then((m) => m.ListingMap),
  {
    ssr: false,
    loading: () => <Skeleton className="h-full min-h-[320px] w-full" />,
  },
);

export function ListingMapDynamic(props: ComponentProps<typeof ListingMap>) {
  return <Map {...props} />;
}
