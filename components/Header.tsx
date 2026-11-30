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
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-3.5 py-2 transition-all duration-300 sm:px-5",
            scrolled || open
              ? "glass-pill"
              : "bg-white/95 shadow-[0_6px_24px_rgba(15,39,68,0.12)]"
          )}
        >
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <Image
              src={LOGO}
              alt="Constant AN Co."
              width={120}
              height={40}
              className="h-7 w-auto object-contain sm:h-8"
              priority
            />
            <span className="font-display text-[13px] font-semibold tracking-tight text-[#0b1c2c] sm:text-sm">
              Constant AN Co.
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-[13px] font-medium text-[#0b1c2c]/70 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 transition hover:bg-[#eef3fa] hover:text-[#0b1c2c]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#quote"
              className="ml-2 rounded-full bg-[#0b1c2c] px-4 py-2 text-[13px] font-semibold text-white"
            >
              Get a Quote
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0b1c2c]/90 text-white md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "h-0.5 w-3.5 origin-center bg-white transition",
                  open && "translate-y-[3.5px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-3.5 bg-white transition",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "h-0.5 w-3.5 origin-center bg-white transition",
                  open && "-translate-y-[3.5px] -rotate-45"
                )}
              />
            </div>
          </button>
        </div>

        {open && (
          <div className="glass-pill mt-2 rounded-2xl p-3 md:hidden">
            <nav className="flex flex-col gap-0.5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#0b1c2c]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#quote"
                className="mt-2 rounded-full bg-[#0b1c2c] px-4 py-2.5 text-center text-sm font-semibold text-white"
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
