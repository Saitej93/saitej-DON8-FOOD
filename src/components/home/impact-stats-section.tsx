"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { Utensils, Wheat, Handshake } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  {
    icon: <Utensils className="h-10 w-10 text-primary" />,
    value: 25000,
    label: "Meals Served",
  },
  {
    icon: <Wheat className="h-10 w-10 text-primary" />,
    value: 12,
    label: "Tons of Food Saved",
  },
  {
    icon: <Handshake className="h-10 w-10 text-primary" />,
    value: 120,
    label: "NGO Partners",
  },
];

function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;
    let currentCount = 0;
    
    const timer = setInterval(() => {
      currentCount += increment;
      if (currentCount >= value) {
        clearInterval(timer);
        setCount(value);
      } else {
        setCount(Math.ceil(currentCount));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);
  
  return <span className="font-headline text-5xl font-bold tracking-tighter text-primary">{count.toLocaleString()}{count === value && "+"}</span>;
}

export function ImpactStatsSection() {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.5,
    });

  return (
    <section ref={ref} className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {stats.map((stat, index) => (
            <div key={index} className={cn("flex flex-col items-center text-center animate-scroll", inView && "in-view")}>
              {stat.icon}
              <div className="mt-4">
                {inView && <AnimatedCounter value={stat.value} />}
              </div>
              <p className="mt-2 text-lg font-medium text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
