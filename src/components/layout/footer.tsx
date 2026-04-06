import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/logo";
import { Linkedin, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/95">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-4">
        <div className="flex flex-col space-y-4">
          <Logo />
          <p className="text-sm text-foreground/60">
            Turning leftovers into lifelines.
          </p>
          <div className="flex space-x-4">
            <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 text-foreground/60 transition-colors hover:text-primary" />
            </Link>
            <Link href="#" aria-label="Instagram">
                <Instagram className="h-6 w-6 text-foreground/60 transition-colors hover:text-primary" />
            </Link>
            <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-foreground/60 transition-colors hover:text-primary" />
            </Link>
          </div>
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about-us" className="text-foreground/60 hover:text-primary">About Us</Link></li>
            <li><Link href="/listings" className="text-foreground/60 hover:text-primary">Food Listings</Link></li>
            <li><Link href="/csr" className="text-foreground/60 hover:text-primary">CSR Partners</Link></li>
            <li><Link href="#" className="text-foreground/60 hover:text-primary">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-headline text-lg font-semibold">Legal</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/terms-of-service" className="text-foreground/60 hover:text-primary">Terms of Service</Link></li>
            <li><Link href="/privacy-policy" className="text-foreground/60 hover:text-primary">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
            <h3 className="font-headline text-lg font-semibold">Sponsor a Meal</h3>
            <p className="mt-4 text-sm text-foreground/60">Your contribution can make a world of difference. Subscribe to our newsletter for updates.</p>
            <div className="mt-4 flex flex-col space-y-2">
                <Input type="email" placeholder="Enter your email" />
                <Button>Subscribe</Button>
            </div>
            <Button className="mt-4 w-full bg-accent hover:bg-accent/90 text-accent-foreground">Donate Now</Button>
        </div>
      </div>
      <div className="border-t border-border/40 py-4">
        <p className="text-center text-sm text-foreground/60">
          © {new Date().getFullYear()} Don8Food. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
