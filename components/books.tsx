import Image from "next/image";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { BooksCarousel } from "@/components/books-carousel";
import { StarRating } from "@/components/star-rating";
import { Card } from "@/components/ui/card";
import { CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { prisma } from "@/lib/prisma";

async function getBooks() {
  "use cache";
  cacheLife("hours");

  const books = await prisma.book.findMany({
    where: { publishedAt: { gte: 2022 } },
    orderBy: { publishedAt: "desc" },
  });
  return books;
}

type BookData = Awaited<ReturnType<typeof getBooks>>[number];

function Book({ book }: { book: BookData }) {
  return (
    <Link href={`/books/${book.slug}`}>
      {" "}
      <Card className="h-full gap-0 py-0 hover:scale-101 active:scale-101 transition-transform cursor-pointer">
        <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
          <Image
            src={book.cover}
            alt={`Cover of ${book.name}`}
            fill
            sizes="(max-width: 639px) 85vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex flex-col gap-1">
            <h3 className="font-heading text-lg leading-snug font-semibold tracking-tight text-foreground">
              {book.name}
            </h3>
            <p className="text-sm text-muted-foreground">by {book.author}</p>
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
          </div>

          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {book.content}
          </p>
        </div>
      </Card>
    </Link>
  );
}

export default async function Books() {
  const books = await getBooks();

  if (books.length === 0) {
    return null;
  }

  return (
    <section
      id="latest-books"
      aria-labelledby="latest-books-heading"
      className="flex w-full flex-col items-center gap-10 border-t border-border py-16 sm:py-24"
    >
      <h2
        id="latest-books-heading"
        className="px-6 text-center font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
      >
        Latest Books
      </h2>

      {/* Desktop wrapped layout (sm and up) */}
      <div className="hidden w-full max-w-6xl grid-cols-2 gap-6 px-6 sm:grid lg:grid-cols-3">
        {books.map((book) => (
          <Book key={book.id} book={book} />
        ))}
      </div>

      {/* Mobile swipeable carousel (below sm) */}
      <div className="w-full px-6 sm:hidden">
        <BooksCarousel count={books.length}>
          <CarouselContent>
            {books.map((book) => (
              <CarouselItem key={book.id} className="basis-[85%]">
                <Book book={book} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </BooksCarousel>
      </div>
    </section>
  );
}
