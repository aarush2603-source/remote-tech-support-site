"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Headphones, Laptop2 } from "lucide-react";

import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();

  const isOnHome = pathname === "/" || pathname === "/#";

  const handleAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) return;

    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (!element) return;

    event.preventDefault();
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Laptop2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold sm:text-base">
              RemoteFix IT
            </span>
            <span className="text-[11px] text-muted-foreground sm:text-xs">
              US‑based remote tech support
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={isOnHome ? link.href : `/${link.href}`}
              onClick={isOnHome ? handleAnchorClick : undefined}
              className="relative transition-colors hover:text-foreground"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-primary transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex sm:text-sm">
            <Headphones className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Live support: (555) 555‑0134</span>
          </div>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/booking">Get Help Now</Link>
          </Button>
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.25 }}
            className="sm:hidden"
          >
            <Button asChild size="sm" className="px-3 text-xs">
              <Link href="/booking">Get Help</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

