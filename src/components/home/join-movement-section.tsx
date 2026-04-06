import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { HandHeart, Building2, Briefcase } from "lucide-react";

const roles = [
  {
    icon: <HandHeart className="h-8 w-8 text-primary" />,
    title: "Become a Donor",
    description: "Have surplus food? Be a hero. List it here and help us feed the hungry.",
    cta: "Start Donating",
    href: "/register?role=donor",
  },
  {
    icon: <Building2 className="h-8 w-8 text-primary" />,
    title: "NGO Sign Up",
    description: "Join our network of verified NGOs to collect and distribute food in your community.",
    cta: "Register as NGO",
    href: "/register?role=ngo",
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    title: "Corporate CSR Partner",
    description: "Partner with us to make a large-scale impact and meet your CSR goals.",
    cta: "Learn More",
    href: "/csr",
  },
];

export function JoinMovementSection() {
  return (
    <section className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Join Our Mission
          </h2>
           <p className="mt-4 text-xl text-primary font-semibold">
            "Be the reason someone eats today."
          </p>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Whether you're an NGO looking to expand your food distribution, a restaurant with surplus food, or a company wanting to make a social impact, there's a place for you in our growing community of changemakers.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {roles.map((role) => (
            <Card key={role.title} className="flex flex-col justify-between text-center shadow-md hover:shadow-lg transition-shadow duration-300 bg-background">
              <CardHeader>
                <div className="mx-auto">{role.icon}</div>
                <CardTitle className="font-headline mt-4">{role.title}</CardTitle>
                <CardDescription className="mt-2">{role.description}</CardDescription>
              </CardHeader>
              <CardFooter className="flex justify-center">
                <Button asChild className="w-full">
                  <Link href={role.href}>{role.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
