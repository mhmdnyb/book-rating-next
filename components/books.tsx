import Book from "./single-book";
import { cacheLife } from "next/cache";

import { BooksCarousel } from "@/components/books-carousel";

import { CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { prisma } from "@/lib/prisma";

export async function getBooks() {
  "use cache";
  cacheLife("hours");

  const books = await prisma.book.findMany({
    where: { publishedAt: { gte: 2022 } },
    orderBy: { publishedAt: "desc" },
  });
  return books;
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
                <Book
                  book={book}
                  imageSizes="(max-width: 639px) 85vw, (max-width: 1023px) 50vw, 33vw"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </BooksCarousel>
      </div>
    </section>
  );
}
