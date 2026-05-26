import { Star } from "lucide-react";
import type { Review } from "@/types/listing";
import { formatDateRu } from "@/lib/dates";

export function ReviewsList({ reviews }: { reviews: Review[] }) {
  return (
    <ul className="space-y-4">
      {reviews.map((review) => (
        <li key={review.id} className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-medium text-zinc-900">{review.author}</span>
            <span className="flex items-center gap-1 text-sm text-zinc-600">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                  aria-hidden
                />
              ))}
            </span>
          </div>
          <p className="text-xs text-zinc-500 mb-2">{formatDateRu(review.date)}</p>
          <p className="text-sm text-zinc-700">{review.text}</p>
        </li>
      ))}
    </ul>
  );
}
