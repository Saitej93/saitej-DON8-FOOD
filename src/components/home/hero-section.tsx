import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center text-center">
      <Image
        src="/Don8FoodBanner.png"
        data-ai-hint="food donation community"
        alt="A vibrant scene of volunteers in Don8Food t-shirts happily giving food to smiling children and families, with a glowing heart symbol in the background."
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full items-center justify-center text-white">
        <div className="container max-w-4xl animate-fade-in px-4">
            <h1 className="font-headline text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                Turning Leftovers into Lifelines
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-primary-foreground/80 md:text-xl">
                Our mission is simple: ensure no good food goes to waste while no person goes hungry. Join us in connecting surplus meals to those who need them most.
            </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/donate">List Surplus Food</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <Link href="/register?role=ngo">I Want to Help</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
