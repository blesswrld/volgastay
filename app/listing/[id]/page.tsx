import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Star, ArrowLeft } from "lucide-react";
import { getAllListings } from "@/data/listings";
import { getListingById } from "@/lib/filters";
import { ListingGallery } from "@/components/listing/listing-gallery";
import { AmenitiesList } from "@/components/listing/amenities-list";
import { ReviewsList } from "@/components/listing/reviews-list";
import { BookingSidebar } from "@/components/listing/booking-sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { APP_NAME } from "@/lib/constants";
import type { Metadata } from "next";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return getAllListings().map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const listing = getListingById(getAllListings(), id);
  if (!listing) return { title: "Не найдено" };
  return {
    title: listing.title,
    description: listing.description.slice(0, 160),
    openGraph: {
      title: listing.title,
      description: listing.description.slice(0, 160),
      images: [listing.images[0]],
    },
  };
}

export default async function ListingPage({ params }: PageProps) {
  const { id } = await params;
  const listing = getListingById(getAllListings(), id);
  if (!listing) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1 text-sm text-zinc-600 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Назад к поиску
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <article>
          <ListingGallery images={listing.images} title={listing.title} />

          <header className="mt-6 space-y-2">
            <p className="text-sm text-teal-700 font-medium">{listing.district}</p>
            <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
              {listing.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600">
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
                {listing.rating.toFixed(1)} · {listing.reviewCount} отзывов
              </span>
              <span>
                {listing.guestsMax} гостей · {listing.bedrooms} спальни ·{" "}
                {listing.bathrooms} ванная
              </span>
            </div>
          </header>

          <section className="mt-8">
            <h2 className="text-lg font-semibold mb-2">О жилье</h2>
            <p className="text-zinc-700 leading-relaxed">{listing.description}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold mb-4">Удобства</h2>
            <AmenitiesList amenities={listing.amenities} />
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold mb-4">Отзывы</h2>
            <ReviewsList reviews={listing.reviews} />
          </section>

          <section className="mt-8 flex items-center gap-4 rounded-2xl border border-zinc-200 p-4">
            <div className="relative h-14 w-14 overflow-hidden rounded-full bg-zinc-100">
              <Image
                src={listing.host.avatar}
                alt={listing.host.name}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div>
              <p className="font-medium">Хозяин: {listing.host.name}</p>
              <p className="text-sm text-zinc-500">
                Отвечает {listing.host.responseTime}
              </p>
            </div>
          </section>
        </article>

        <Suspense fallback={<Skeleton className="h-96 w-full rounded-2xl" />}>
          <BookingSidebar listing={listing} />
        </Suspense>
      </div>
    </div>
  );
}
