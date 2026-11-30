"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { catalogue, totalProductCount } from "@/data/catalogue";

const steps = [
  {
    n: "01",
    title: "Enquiry",
    text: "Share product type, quantity, PIN and artwork.",
  },
  {
    n: "02",
    title: "Quote & proof",
    text: "Specs locked. Pricing and design proof in writing.",
  },
  {
    n: "03",
    title: "Advance",
    text: "50% after design approval. Production starts.",
  },
  {
    n: "04",
    title: "Dispatch",
    text: "QC, balance payment, then ship pan-India.",
  },
];

export default function HomePage() {
  const [activeId, setActiveId] = useState(catalogue[0].id);
  const [query, setQuery] = useState("");

  const active = catalogue.find((c) => c.id === activeId) ?? catalogue[0];

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return active.products;
    return active.products.filter((p) => p.toLowerCase().includes(q));
  }, [active, query]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header />

      <main>
        {/* HERO */}
        <section className="px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-32">
          <div className="mx-auto max-w-5xl">
            <div className="neu px-6 py-10 text-center sm:px-12 sm:py-14">
              <p className="rise text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                Stickers · Labels · Packaging · Print
              </p>
              <h1 className="rise d1 mt-4 font-display text-[1.85rem] font-bold leading-[1.15] text-[var(--navy)] sm:text-4xl lg:text-[2.85rem]">
                Build & grow with
                <br />
                scalable print solutions
              </h1>
              <p className="rise d2 mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-[var(--muted)] sm:text-[15px]">
                {totalProductCount}+ custom print products across {catalogue.length}{" "}
                categories — made to your artwork, for businesses across India.
              </p>
              <div className="rise d3 mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="#quote"
                  className="neu-btn-fill px-6 py-3 text-sm font-semibold"
                >
                  Get a Quote
                </Link>
                <Link
                  href="#products"
                  className="neu-btn px-6 py-3 text-sm font-semibold text-[var(--navy)]"
                >
                  Browse catalogue
                </Link>
              </div>

              <div className="rise d4 mx-auto mt-10 grid max-w-lg gap-3 sm:grid-cols-3">
                {[
                  { t: "Supply", d: "Odisha → all India" },
                  { t: "Terms", d: "50% after approval" },
                  { t: "Focus", d: "B2B · bulk runs" },
                ].map((x) => (
                  <div
                    key={x.t}
                    className="neu-sm px-4 py-3 text-left sm:text-center"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      {x.t}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[var(--navy)]">
                      {x.d}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Catalogue
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                  Products
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {catalogue.length} categories · {totalProductCount} products · quote
                  for pricing
                </p>
              </div>
            </div>

            {/* Category chips */}
            <div className="mt-6 -mx-1 overflow-x-auto pb-2 scrollbar-none">
              <div className="flex min-w-max gap-2 px-1">
                {catalogue.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setActiveId(c.id);
                      setQuery("");
                    }}
                    className={cn(
                      "chip whitespace-nowrap",
                      activeId === c.id ? "chip-active" : "chip-idle"
                    )}
                  >
                    {c.name.split(" &")[0].split(",")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active category panel */}
            <div className="neu mt-5 overflow-hidden">
              <div className="flex flex-col gap-4 border-b border-white/40 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                <div className="product-img-wrap relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
                  <Image
                    src={active.image}
                    alt={active.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-bold text-[var(--navy)] sm:text-xl">
                    {active.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--muted)]">
                    {active.products.length} products in this category
                  </p>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search in this category…"
                    className="input-neu mt-3 max-w-sm"
                  />
                </div>
              </div>

              <ul className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3">
                {visibleProducts.map((name) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 border-b border-white/30 px-4 py-3 last:border-b-0 sm:border-r sm:odd:border-r lg:[&:nth-child(3n)]:border-r-0"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg)] text-[10px] font-bold text-[var(--accent)] shadow-[inset_2px_2px_4px_var(--shadow-dark),inset_-2px_-2px_4px_var(--shadow-light)]">
                      {name.slice(0, 1)}
                    </span>
                    <span className="text-sm font-medium text-[var(--navy)]">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>

              {visibleProducts.length === 0 && (
                <p className="px-5 py-8 text-center text-sm text-[var(--muted)]">
                  No products match “{query}” in this category.
                </p>
              )}

              <div className="border-t border-white/40 px-5 py-4 text-center">
                <Link
                  href="#quote"
                  className="neu-btn-fill inline-flex px-5 py-2.5 text-sm font-semibold"
                >
                  Request quote for this category
                </Link>
              </div>
            </div>

            {/* All categories overview */}
            <div className="mt-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                All categories
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {catalogue.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setActiveId(c.id);
                      setQuery("");
                      document
                        .getElementById("products")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={cn(
                      "neu-sm p-3 text-left transition",
                      activeId === c.id && "ring-2 ring-[var(--accent)]/40"
                    )}
                  >
                    <div className="product-img-wrap relative mb-2 h-20 w-full">
                      <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    </div>
                    <p className="font-display text-xs font-semibold leading-snug text-[var(--navy)] sm:text-sm">
                      {c.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--muted)]">
                      {c.products.length} items
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="how-it-works" className="px-5 py-8 sm:px-8 sm:py-12">
          <div className="neu mx-auto max-w-5xl overflow-hidden">
            <div className="border-b border-white/40 px-6 py-7 sm:px-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                Process
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                How an order moves
              </h2>
            </div>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li
                  key={s.n}
                  className="border-b border-white/40 px-6 py-7 last:border-b-0 sm:px-7 lg:border-b-0 lg:border-r lg:last:border-r-0"
                >
                  <p className="font-display text-sm font-bold text-[var(--accent)]">
                    {s.n}
                  </p>
                  <h3 className="mt-2 font-display text-base font-semibold text-[var(--navy)]">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* QUOTE */}
        <section id="quote" className="px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-12">
            <div className="neu p-6 sm:p-8 lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                Enquiry
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                Request a quote
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Tell us the product and quantity. Pricing depends on material,
                size and delivery location.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <p>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
                    Email
                  </span>
                  <a
                    href="mailto:constantanco@storzen.io"
                    className="mt-0.5 inline-block font-semibold text-[var(--navy)] hover:underline"
                  >
                    constantanco@storzen.io
                  </a>
                </p>
                <p>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
                    Phone
                  </span>
                  <a
                    href="tel:+918637213741"
                    className="mt-0.5 inline-block font-semibold text-[var(--navy)] hover:underline"
                  >
                    +91 86372 13741
                  </a>
                </p>
              </div>
            </div>

            <div className="neu p-5 sm:p-8 lg:col-span-8">
              <QuoteForm />
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
