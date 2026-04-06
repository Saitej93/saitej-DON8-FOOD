"use client";

import { HandHeart, Truck, Smile } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useInView } from "react-intersection-observer";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: <HandHeart className="h-10 w-10 text-primary" />,
    title: "Step 1: List Surplus Food",
    description: "Donors with extra food—from restaurants to households—list their items on our platform in just a few clicks.",
    delay: "delay-100",
  },
  {
    icon: <Truck className="h-10 w-10 text-primary" />,
    title: "Step 2: Accept & Pick Up",
    description: "Verified NGOs and volunteers get real-time alerts, accept the listings, and arrange for a quick and safe pickup.",
    delay: "delay-200",
  },
  {
    icon: <Smile className="h-10 w-10 text-primary" />,
    title: "Step 3: Deliver to the Needy",
    description: "The collected food is promptly delivered to communities, shelters, and individuals, turning surplus into smiles.",
    delay: "delay-300",
  },
];

export function HowItWorksSection() {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

  return (
    <section ref={ref} className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Our process is simple, efficient, and impactful.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className={cn("animate-scroll", inView && "in-view")}>
                <Card className="h-full text-center shadow-md hover:shadow-lg transition-shadow duration-300 bg-background">
                <CardHeader>
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    {step.icon}
                    </div>
                    <CardTitle className="font-headline mt-6">{step.title}</CardTitle>
                    <CardDescription className="mt-2 text-base">
                    {step.description}
                    </CardDescription>
                </CardHeader>
                </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
