"use client";

import * as React from "react";

import {
  Carousel,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type BooksCarouselProps = {
  count: number;
  children: React.ReactNode;
};

export function BooksCarousel({ count, children }: BooksCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    handleSelect();
    api.on("select", handleSelect);
    api.on("reInit", handleSelect);

    return () => {
      api.off("select", handleSelect);
      api.off("reInit", handleSelect);
    };
  }, [api]);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Carousel
        setApi={setApi}
        opts={{ align: "start" }}
        className="w-full"
        aria-label="Latest books"
      >
        {children}
        <CarouselPrevious className="start-2 bg-background/80 backdrop-blur-sm" />
        <CarouselNext className="end-2 bg-background/80 backdrop-blur-sm" />
      </Carousel>

      {count > 1 && (
        <div
          className="flex items-center justify-center gap-1.5"
          role="tablist"
          aria-label="Choose a book slide"
        >
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={current === index}
              aria-label={`Go to book ${index + 1}`}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                current === index
                  ? "w-5 bg-primary"
                  : "w-1.5 bg-muted-foreground/30",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
