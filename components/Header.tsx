"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const LOGO = "/file_00000000e36c8208be17e4bffacc931a.png";

const nav = [
  { href: "#products", label: "Products" },
  { href: "#how-it-works", label: "Process" },
  { href: "#quote", label: "Quote" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5",
            scrolled || open ? "glass-strong" : "glass"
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
              width={140}
              height={44}
              className="h-8 w-auto object-contain"
              priority
            />
            <span className="hidden font-display text-[13px] font-semibold tracking-tight text-[var(--navy)] sm:inline">
              Constant AN Co.
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-[13px] font-medium text-[var(--navy)]/70 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 transition hover:bg-[var(--blue-pale)] hover:text-[var(--navy)]"
              >
                {item.label}
              </Link>
            ))}
            <Link href="#quote" className="btn-primary ml-2 !px-4 !py-2 text-[13px]">
              Request quote
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--navy)]/5 text-[var(--navy)] md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 w-4 origin-center bg-[var(--navy)] transition",
                  open && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-4 bg-[var(--navy)] transition",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-4 origin-center bg-[var(--navy)] transition",
                  open && "-translate-y-[3.5px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>

        {open && (
          <div className="glass-strong mt-2 rounded-2xl p-3 md:hidden">
            <nav className="flex flex-col gap-0.5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--navy)]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#quote"
                className="btn-primary mt-2 text-center text-sm"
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
