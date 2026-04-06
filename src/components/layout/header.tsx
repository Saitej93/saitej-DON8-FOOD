"use client";

import Link from "next/link";
import { Menu, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Food Listings" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/csr", label: "For Corporates" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 max-w-7xl items-center">
        {/* Left Section: Logo */}
        <div className="flex items-center lg:flex-1">
          <Link href="/" className="flex items-center space-x-2">
            <Logo />
          </Link>
        </div>
        
        {/* Middle Section: Desktop Navigation */}
        <nav className="hidden lg:flex items-center justify-center">
          <div className="flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative transition-colors hover:text-primary after:absolute after:bottom-[-2px] after:left-0 after:h-0.5 after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:origin-center hover:after:scale-x-100",
                  pathname === link.href
                    ? "text-primary after:scale-x-100"
                    : "text-foreground/60"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Right Section: Actions & Mobile Menu */}
        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden sm:flex items-center space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/register">Sign Up</Link>
            </Button>
          </div>
          <Button asChild className="hidden lg:flex">
            <Link href="/donate">
              <HandHeart className="mr-2 h-4 w-4" />
              List Food
            </Link>
          </Button>
          <ThemeToggle />
          
          {/* Mobile Nav Trigger */}
          <div className="flex lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-xs p-6">
                <Link href="/" className="mb-6 flex items-center space-x-2">
                  <Logo />
                </Link>
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        className="text-lg font-medium text-foreground/80 hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-border/40 space-y-3">
                  <SheetClose asChild>
                    <Button asChild className="w-full">
                      <Link href="/donate">
                        <HandHeart className="mr-2 h-4 w-4" />
                        List Surplus Food
                      </Link>
                    </Button>
                  </SheetClose>
                   <SheetClose asChild>
                     <Button variant="secondary" asChild className="w-full">
                       <Link href="/register">Sign Up</Link>
                     </Button>
                   </SheetClose>
                   <SheetClose asChild>
                     <Button variant="outline" asChild className="w-full">
                       <Link href="/login">Login</Link>
                     </Button>
                   </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
