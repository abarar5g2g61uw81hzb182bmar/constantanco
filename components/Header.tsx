"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const LOGO = "/file_00000000e36c8208be17e4bffacc931a.png";

const nav = [
  { href: "#products", label: "Products" },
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
            "flex items-center justify-between rounded-full px-3.5 py-2 transition-all duration-500 sm:px-5",
            scrolled || open
              ? "glass-pill"
              : "border border-white/20 bg-white/10 backdrop-blur-xl"
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <Image
              src={LOGO}
              alt="Constant AN Co."
              width={120}
              height={40}
              className="h-8 w-auto object-contain"
              priority
            />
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
                  "rounded-full px-3.5 py-1.5 transition-all duration-300 active:scale-95",
                  scrolled
                    ? "text-navy/65 hover:bg-blue-pale hover:text-navy"
                    : "text-white/75 hover:bg-white/15 hover:text-white"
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
              "inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 active:scale-90 md:hidden",
              scrolled || open
                ? "bg-navy/5 text-navy"
                : "bg-white/15 text-white"
            )}
            onClick={() => setOpen((v) => !v)}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 w-4 origin-center transition-all duration-300",
                  scrolled || open ? "bg-navy" : "bg-white",
                  open && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-4 transition-all duration-300",
                  scrolled || open ? "bg-navy" : "bg-white",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-4 origin-center transition-all duration-300",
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
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-navy/80 transition active:scale-[0.98] hover:bg-blue-pale"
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
