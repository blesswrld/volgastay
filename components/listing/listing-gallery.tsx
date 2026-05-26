"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ListingGalleryProps = {
  images: string[];
  title: string;
};

export function ListingGallery({ images, title }: ListingGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-2">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100">
        <Image
          src={images[active]}
          alt={`${title} — фото ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 900px"
          className="object-cover"
        />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "relative aspect-video overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500",
              active === i && "ring-2 ring-teal-600",
            )}
            aria-label={`Показать фото ${i + 1}`}
            aria-current={active === i}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="200px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
