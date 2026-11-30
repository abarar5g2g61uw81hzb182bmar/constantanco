"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const LOGO = "/file_00000000e36c8208be17e4bffacc931a.png";

const nav = [
  { href: "#products", label: "Products" },
  { href: "#how-it-works", label: "Process" },
  { href: "#quote", label: "Quote" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image
            src={LOGO}
            alt="Constant AN Co."
            width={140}
            height={44}
            className="h-9 w-auto object-contain brightness-0 invert"
            priority
          />
          <span className="hidden font-display text-[13px] font-medium tracking-tight text-white sm:inline">
            Constant AN Co.
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-[13px] text-white/70 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
          <Link href="#quote" className="rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#07111c]">
            Request quote
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex flex-col gap-1.5">
            <span className={cn("h-px w-4 bg-white transition", open && "translate-y-[3.5px] rotate-45")} />
            <span className={cn("h-px w-4 bg-white transition", open && "opacity-0")} />
            <span className={cn("h-px w-4 bg-white transition", open && "-translate-y-[3.5px] -rotate-45")} />
          </div>
        </button>
      </div>

      {open && (
        <div className="nav-shell mx-auto mt-3 max-w-6xl rounded-2xl p-3 md:hidden">
          <nav className="flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#07111c]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
