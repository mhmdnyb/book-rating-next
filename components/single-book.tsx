import Link from "next/link";
import Image from "next/image";
import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { StarRating } from "./star-rating";

export type BookCardData = {
  id: number;
  slug: string;
  name: string;
  author: string;
  cover: string;
  rating: number;
  ratingCount: number;
  publishedAt: number;
  content: string;
  category?: {
    name: string;
  } | null;
};

export default function Book({
  book,
  imageSizes = "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw",
}: {
  book: BookCardData;
  imageSizes?: string;
}) {
  return (
    <Link href={`/books/${book.slug}`} className="block h-full">
      <Card className="h-full gap-0 py-0 hover:scale-101 active:scale-101 transition-transform cursor-pointer">
        <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
          <Image
            src={book.cover}
            alt={`Cover of ${book.name}`}
            fill
            sizes={imageSizes}
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 flex-col gap-1">
              <h3 className="font-heading text-lg leading-snug font-semibold tracking-tight text-foreground">
                {book.name}
              </h3>
              <p className="text-sm text-muted-foreground">by {book.author}</p>
            </div>
            <Badge
              variant="outline"
              className="shrink-0 gap-1 tabular-nums text-muted-foreground"
              aria-label={`Published in ${book.publishedAt}`}
            >
              <Calendar className="size-3" aria-hidden="true" />
              {book.publishedAt}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <StarRating
              value={book.rating}
              size="sm"
              orientation="horizontal"
            />
            <span className="text-xs text-muted-foreground">
              {book.rating.toFixed(1)} ({book.ratingCount})
            </span>
            {book.category?.name ? (
              <Badge variant="secondary" className="ms-auto">
                {book.category.name}
              </Badge>
            ) : null}
          </div>

          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {book.content}
          </p>
        </div>
      </Card>
    </Link>
  );
}
