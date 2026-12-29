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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { prisma } from "@/lib/prisma";

const SORT_OPTIONS = [
  { value: "latest", label: "Latest Available" },
  { value: "rating", label: "Highest Rated" },
  { value: "title", label: "Title (A–Z)" },
];

export const metadata: Metadata = {
  title: "All Books | Book Club",
  description:
    "Explore the full catalog, filter by rating, or browse the latest releases.",
};

async function getAllBooks() {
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
  });
}

export default async function BookPage() {
  const books = await getAllBooks();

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
              <NumberField
                id="books-rating"
                name="rating"
                defaultValue={0}
                min={0}
                max={5}
                step={0.5}
                size="lg"
                className="w-auto flex-row items-center gap-2"
              >
                <NumberFieldScrubArea
                  label="Min Rating (0–5)"
                  className="whitespace-nowrap text-muted-foreground"
                />
                <NumberFieldGroup className="w-37">
                  <NumberFieldDecrement />
                  <NumberFieldInput aria-label="Minimum rating from 0 to 5" />
                  <NumberFieldIncrement />
                </NumberFieldGroup>
              </NumberField>
            </div>

            <Select name="sort" defaultValue="latest" items={SORT_OPTIONS}>
              <SelectTrigger
                id="books-sort"
                aria-label="Sort books"
                className="w-44"
              >
                <Clock
                  className="size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false}>
                <SelectGroup>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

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
