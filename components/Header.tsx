"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "#products", label: "Products" },
  { href: "#customisation", label: "Customisation" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#quote", label: "Get a Quote" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5",
            scrolled || open
              ? "glass-pill"
              : "bg-white/15 backdrop-blur-md border border-white/20"
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white text-xs font-bold">
              C
            </div>
            <span
              className={cn(
                "font-display text-sm font-semibold tracking-tight sm:text-[15px]",
                scrolled || open ? "text-navy" : "text-white"
              )}
            >
              Constant AN Co.
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 transition",
                  scrolled
                    ? "text-navy/65 hover:bg-blue-pale hover:text-navy"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            aria-label="Toggle menu"
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-full md:hidden",
              scrolled || open ? "bg-navy/5 text-navy" : "bg-white/15 text-white"
            )}
            onClick={() => setOpen((v) => !v)}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 w-4 origin-center transition",
                  scrolled || open ? "bg-navy" : "bg-white",
                  open && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-4 transition",
                  scrolled || open ? "bg-navy" : "bg-white",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-4 origin-center transition",
                  scrolled || open ? "bg-navy" : "bg-white",
                  open && "-translate-y-[3.5px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>

        {open && (
          <div className="glass-pill mt-2 rounded-2xl p-3 md:hidden animate-fade-up">
            <nav className="flex flex-col gap-0.5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-navy/80 transition hover:bg-blue-pale"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
