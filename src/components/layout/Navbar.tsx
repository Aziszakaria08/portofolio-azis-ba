"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  fullName: string;
  cvUrl: string | null;
}

const NAV_LINKS = [
  { href: "/#beranda", label: "Beranda" },
  { href: "/#pengalaman", label: "Pengalaman" },
  { href: "/#studi-kasus", label: "Studi Kasus" },
  { href: "/#keahlian", label: "Keahlian" },
  { href: "/#kontak", label: "Kontak" },
];

export function Navbar({ fullName, cvUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-heading text-sm font-semibold tracking-[-0.02em] text-foreground"
        >
          {fullName.toLowerCase().replace(/\s+/g, "")}
          <span className="text-muted-foreground">.</span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {cvUrl ? (
            <Button asChild size="sm" variant="default">
              <a href={cvUrl} target="_blank" rel="noopener noreferrer">
                Download CV
              </a>
            </Button>
          ) : null}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-border md:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          {cvUrl ? (
            <Button asChild size="sm" className="mt-2 w-full">
              <a href={cvUrl} target="_blank" rel="noopener noreferrer">
                Download CV
              </a>
            </Button>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
