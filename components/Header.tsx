"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "#products", label: "Products" },
  { href: "#customisation", label: "Customisation" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50 border-b border-navy/8 bg-ivory/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo-an.svg"
            alt="Constant AN Co."
            width={48}
            height={32}
            className="h-8 w-auto"
            priority
          />
          <span className="font-display text-sm font-semibold tracking-tight text-navy sm:text-base">
            Constant AN Co.
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-navy/80 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#quote"
            className="hidden rounded-full bg-navy px-4 py-2 text-sm font-medium text-ivory transition hover:bg-navy-700 sm:inline-flex"
          >
            Request quote
          </Link>

          <button
            type="button"
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 w-5 origin-center bg-navy transition",
                  open && "translate-y-[3px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-5 bg-navy transition",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-5 origin-center bg-navy transition",
                  open && "-translate-y-[3px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "border-t border-navy/8 bg-ivory md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-navy/80 transition hover:bg-navy/5 hover:text-navy"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#quote"
            className="mt-2 rounded-full bg-navy px-4 py-2.5 text-center text-sm font-medium text-ivory"
            onClick={() => setOpen(false)}
          >
            Request quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
