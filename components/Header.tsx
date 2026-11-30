"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** New brand mark — public/file_00000000aa4882088c4b2cdbb2eabddc.png */
const LOGO = "/file_00000000aa4882088c4b2cdbb2eabddc.png";

const nav = [
  { href: "#products", label: "Products" },
  { href: "#how-it-works", label: "Process" },
  { href: "#quote", label: "Quote" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="glass-soft flex items-center justify-between rounded-full px-3.5 py-2 sm:px-5 sm:py-2.5">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <Image
              src={LOGO}
              alt="Constant AN Co."
              width={140}
              height={48}
              className="h-8 w-auto object-contain sm:h-9"
              priority
            />
            <span className="hidden font-display text-[13px] font-semibold tracking-tight text-[var(--navy)] sm:inline">
              Constant AN Co.
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 text-[13px] font-semibold text-[var(--ink)]/65 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 transition hover:bg-white/40 hover:text-[var(--navy)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#quote"
              className="neu-btn-fill ml-2 px-4 py-2 text-[12px] font-semibold tracking-wide"
            >
              Get a Quote
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Menu"
            className="neu-btn inline-flex h-9 w-9 items-center justify-center md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 w-3.5 origin-center bg-[var(--navy)] transition",
                  open && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-3.5 bg-[var(--navy)] transition",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-3.5 origin-center bg-[var(--navy)] transition",
                  open && "-translate-y-[3.5px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>

        {open && (
          <div className="glass-soft mt-2 rounded-2xl p-3 md:hidden">
            <nav className="flex flex-col gap-0.5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--navy)]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#quote"
                className="neu-btn-fill mt-2 px-4 py-2.5 text-center text-sm font-semibold"
                onClick={() => setOpen(false)}
              >
                Get a Quote
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
