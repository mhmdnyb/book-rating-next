import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { BookOpen, Clock, Search, Star } from "lucide-react";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from "@/components/reui/number-field";
import Book from "@/components/single-book";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

import { Separator } from "@/components/ui/separator";
import { prisma } from "@/lib/prisma";
import ClientNumberField from "@/components/client-numberfield";
import ClientSelect from "@/components/client-select";

export const metadata: Metadata = {
  title: "All Books | Book Club",
  description:
    "Explore the full catalog, filter by rating, or browse the latest releases.",
};
const FILTER = {
  latest: { publishedAt: "desc" },
  highest: { rating: "desc" },
  "A-Z": { name: "asc" },
} as const;
type Sort = keyof typeof FILTER;
async function getAllBooks(rating: number, sort: Sort) {
  "use cache";
  cacheLife("hours");

  return prisma.book.findMany({
    include: {
      category: {
        select: {
          name: true,
        },
      },
    },
    where: { rating: { lte: rating ?? 5 } },
    orderBy: FILTER[sort] ?? FILTER.latest,
  });
}
export const instant = false;
export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ rating: number; sort: Sort }>;
}) {
  const params = await searchParams;
  const rating = Number(params.rating);
  const sort = params.sort;
  const books = await getAllBooks(rating, sort);

  return (
    <main className="flex flex-1 flex-col items-center bg-background px-6 pt-24 pb-16 sm:pt-28">
      <div className="flex w-full max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            All Books
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Explore the full catalog, filter by rating, or browse the latest
            releases.
          </p>
        </header>

        <div
          aria-label="Search and filter books"
          className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
        >
          <InputGroup className="w-full lg:max-w-sm">
            <InputGroupAddon align="inline-start">
              <Search className="size-4" aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              id="books-search"
              name="q"
              type="search"
              placeholder="Search books by title or author..."
              aria-label="Search books by title or author"
            />
          </InputGroup>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Star
                className="size-4 shrink-0 fill-amber-500 text-amber-500"
                aria-hidden="true"
              />
              <ClientNumberField></ClientNumberField>
            </div>

            <ClientSelect></ClientSelect>

            <p className="text-xs tabular-nums whitespace-nowrap text-muted-foreground">
              Showing {books.length} {books.length === 1 ? "book" : "books"}
            </p>
          </div>
        </div>

        <Separator />

        {books.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card/40 px-6 py-16 text-center">
            <BookOpen
              className="size-8 text-muted-foreground"
              aria-hidden="true"
            />
            <p className="text-sm text-muted-foreground">
              No books available yet.
            </p>
          </div>
        ) : (
          <section
            aria-label="Books catalog"
            className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {books.map((book) => (
              <Book key={book.id} book={book} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
