import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Ripple } from "@/components/ui/ripple";
import { Separator } from "@/components/ui/separator";

const HERO_STATS = [
  { value: 48, suffix: "k+", decimalPlaces: 0, label: "Reviews" },
  { value: 12, suffix: "k+", decimalPlaces: 0, label: "Readers" },
  { value: 9.5, suffix: "k+", decimalPlaces: 1, label: "Shelves" },
];

export default function Hero() {
  return (
    <section className="relative isolate flex w-full flex-1 flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16 text-center sm:pt-28">
      <Ripple
        mainCircleOpacity={0.18}
        numCircles={6}
        className="-z-10"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-6 sm:my-12">
        <Badge
          variant="outline"
          className="h-auto px-3 py-1 text-xs text-muted-foreground"
        >
          Your reading journal &amp; shelf
        </Badge>

        <h1 className="font-heading text-4xl leading-[1.08] font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Review every book.
          <br />
          Build your shelf.
        </h1>

        <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          Share honest reviews, discover your next favorite read, and organize
          books in your personal dashboard.
        </p>

        <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Button size="lg" className="w-full px-6 sm:w-auto">
            Get Started
          </Button>
          <Button variant="outline" size="lg" className="w-full px-6 sm:w-auto">
            Log in
          </Button>
        </div>

        <Separator className="mt-2 max-w-md" />

        <div className="flex flex-wrap items-baseline justify-center gap-x-8 gap-y-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="font-heading text-2xl font-bold text-foreground">
                <NumberTicker
                  value={stat.value}
                  decimalPlaces={stat.decimalPlaces}
                  className="tracking-tight text-foreground dark:text-foreground"
                />
                {stat.suffix}
              </span>
              <span className="text-sm text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
