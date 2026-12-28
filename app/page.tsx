import Hero from "@/components/hero";
import Review from "@/components/reviews";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center bg-background">
      <Hero />
      <Review></Review>
    </main>
  );
}
