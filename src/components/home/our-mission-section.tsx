"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowDownCircle, Smile, Clock, ShieldCheck } from "lucide-react";

const stats = [
    {
        icon: <ArrowDownCircle className="h-8 w-8 text-primary" />,
        value: "40%",
        label: "Food waste reduction in partner restaurants",
    },
    {
        icon: <Smile className="h-8 w-8 text-primary" />,
        value: "98%",
        label: "NGO satisfaction rate",
    },
    {
        icon: <Clock className="h-8 w-8 text-primary" />,
        value: "24/7",
        label: "Platform availability",
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-primary" />,
        value: "100%",
        label: "Verified NGO partners",
    },
];

export function OurMissionSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Mission Text */}
          <div>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Our Mission
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              At Don8Food, we believe that no one should go hungry while perfectly good food goes to waste. We're bridging the gap between food surplus and food insecurity, creating a sustainable solution that benefits both our environment and our communities.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Our revolutionary platform connects restaurants, caterers, event organizers, and households with verified NGOs and charities, making food donation simple, safe, and impactful. Every meal saved is a step toward a more equitable and sustainable world.
            </p>
          </div>

          {/* Right Column: Founder Card */}
          <Card className="shadow-lg bg-secondary/50">
            <CardContent className="p-6">
                <div className="flex items-start gap-4 sm:items-center">
                    <Avatar className="h-[100px] w-[100px]">
                        <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="man" alt="Vemula Sai Teja" />
                        <AvatarFallback>VST</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-headline text-2xl font-bold">Vemula Sai Teja</h3>
                        <p className="text-primary font-semibold">Founder & Visionary</p>
                        <p className="text-sm text-muted-foreground">Social Impact Entrepreneur</p>
                    </div>
                </div>
                <blockquote className="mt-4 border-l-4 border-primary pl-4 italic text-foreground/80 text-sm">
                "Growing up, I witnessed the heartbreaking paradox of abundant food waste alongside widespread hunger in our communities. This contradiction ignited a fire in me to create change. Don8Food was born from my deep conviction that technology can be a powerful force for social good. My vision is simple yet ambitious: to create a world where no edible food goes to waste while people go hungry. Every line of code we write, every partnership we forge, and every meal we save brings us closer to this reality. This isn't just a business for me—it's my life's mission to ensure that abundance reaches those who need it most."
                </blockquote>
                 <p className="mt-4 text-sm font-semibold text-primary">Personal Mission</p>
                 <p className="mt-2 text-sm text-muted-foreground">
                 "I started this initiative because I believe that in a world of abundance, hunger should not exist. Technology has given us the tools to solve this challenge, and I'm committed to making that solution accessible, scalable, and impactful for every community."
                 </p>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row: Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                    {stat.icon}
                    <p className="mt-2 font-headline text-4xl font-bold text-primary">{stat.value}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
