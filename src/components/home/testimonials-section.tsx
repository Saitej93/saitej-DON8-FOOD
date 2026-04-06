import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "Partnering with Don8Food has amplified our impact tenfold. The platform is a lifeline, connecting us to a steady stream of donations that help us feed hundreds daily.",
    name: "Aisha Khan",
    title: "Director, Bright Future NGO",
    avatar: "https://placehold.co/100x100.png",
    avatar_hint: "woman portrait"
  },
  {
    quote: "As a restaurant owner, I used to hate seeing good food go to waste. Don8Food made it incredibly easy to donate our surplus. It feels great knowing we're helping the community.",
    name: "David Chen",
    title: "Owner, The Gourmet Kitchen",
    avatar: "https://placehold.co/100x100.png",
    avatar_hint: "man portrait"
  },
  {
    quote: "Our company's CSR initiatives are now more meaningful. The data and stories from Don8Food help us show real-world impact to our stakeholders. It's a win-win.",
    name: "Maria Rodriguez",
    title: "CSR Manager, Tech Solutions Inc.",
    avatar: "https://placehold.co/100x100.png",
    avatar_hint: "woman corporate"
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Voices of Our Community
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Hear from the people who make our mission possible.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-secondary shadow-sm">
              <CardContent className="pt-6">
                <p className="italic text-foreground/80">"{testimonial.quote}"</p>
                <div className="mt-4 flex items-center">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.avatar_hint} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
