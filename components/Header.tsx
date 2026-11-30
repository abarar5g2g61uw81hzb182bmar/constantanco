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
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass-strong flex items-center justify-between rounded-2xl px-4 py-3 sm:px-5">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/logo-an.svg"
              alt="Constant AN Co."
              width={40}
              height={28}
              className="h-7 w-auto"
              priority
            />
            <span className="font-display text-sm font-semibold tracking-tight text-navy sm:text-[15px]">
              Constant AN Co.
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 text-sm font-medium text-navy/65 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 transition hover:bg-blue-pale hover:text-navy"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="#quote"
              className="btn-primary hidden px-4 py-2 text-sm font-medium sm:inline-flex"
            >
              Request quote
            </Link>

            <button
              type="button"
              aria-label="Toggle menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow-sm md:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              <div className="flex flex-col gap-1.5">
                <span
                  className={cn(
                    "h-0.5 w-4 origin-center bg-navy transition",
                    open && "translate-y-[3.5px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-4 bg-navy transition",
                    open && "opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "h-0.5 w-4 origin-center bg-navy transition",
                    open && "-translate-y-[3.5px] -rotate-45"
                  )}
                />
              </div>
            </button>
          </div>
        </div>

        {open && (
          <div className="glass-strong mt-2 rounded-2xl p-3 md:hidden animate-fade-up">
            <nav className="flex flex-col gap-0.5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-navy/80 transition hover:bg-white/70"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#quote"
                className="btn-primary mt-2 py-2.5 text-center text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                Request quote
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
