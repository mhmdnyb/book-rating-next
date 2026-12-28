import Image from "next/image";

import { StarRating } from "@/components/star-rating";
import { Marquee } from "@/components/ui/marquee";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { cacheLife } from "next/cache";

type ReviewCardProps = {
  name: string;
  comment: string;
  rating: number;
};

function ReviewCard({ name, comment, rating }: ReviewCardProps) {
  return (
    <figure
      className={cn(
        "relative flex w-80 shrink-0 cursor-pointer flex-col gap-3 overflow-hidden rounded-xl border border-border bg-card/60 p-4 text-left transition-colors hover:bg-accent/50",
      )}
    >
      <div className="flex items-center gap-3">
        <Image
          src="/placeholder.webp"
          alt=""
          width={36}
          height={36}
          className="size-9 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col gap-1">
          <figcaption className="text-sm leading-none font-medium text-foreground">
            {name}
          </figcaption>
          <StarRating
            value={rating}
            size="sm"
            orientation="horizontal"
            className="text-foreground"
          />
        </div>
      </div>
      <blockquote className="text-sm leading-relaxed text-muted-foreground">
        {comment}
      </blockquote>
    </figure>
  );
}

export default async function Review() {
  "use cache";
  cacheLife("hours");

  const reviews = await prisma.review.findMany({
    include: {
      user: {
        select: {
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (reviews.length === 0) {
    return null;
  }

  const midpoint = Math.ceil(reviews.length / 2);
  const firstRow = reviews.slice(0, midpoint);
  const secondRow = reviews.slice(midpoint);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="flex w-full flex-col items-center gap-10 border-t border-border py-16 sm:py-24"
    >
      <h2
        id="reviews-heading"
        className="px-6 text-center font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
      >
        What Readers Are Saying
      </h2>

      <div className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
        <Marquee pauseOnHover className="w-full [--duration:60s] [--gap:1rem]">
          {firstRow.map((review) => (
            <ReviewCard
              key={review.id}
              name={review.user.name}
              comment={review.comment}
              rating={review.rating}
            />
          ))}
        </Marquee>

        {secondRow.length > 0 && (
          <Marquee
            reverse
            pauseOnHover
            className="w-full [--duration:60s] [--gap:1rem]"
          >
            {secondRow.map((review) => (
              <ReviewCard
                key={review.id}
                name={review.user.name}
                comment={review.comment}
                rating={review.rating}
              />
            ))}
          </Marquee>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-linear-to-r from-background to-transparent sm:w-1/4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-linear-to-l from-background to-transparent sm:w-1/4"
        />
      </div>
    </section>
  );
}
