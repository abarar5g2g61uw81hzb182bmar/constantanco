"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import ProductOrderSheet from "@/components/ProductOrderSheet";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  catalogue,
  getProductImage,
  totalProductCount,
} from "@/data/catalogue";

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
  const [orderProduct, setOrderProduct] = useState<string | null>(null);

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
                {totalProductCount}+ products across {catalogue.length}{" "}
                categories. Tap any product to order on WhatsApp.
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
                  { t: "Order", d: "WhatsApp in 1 tap" },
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

        <section id="products" className="px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                Catalogue
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                Products
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Tap a product → quantity & design → WhatsApp
              </p>
            </div>

            <div className="mt-6 -mx-1 overflow-x-auto pb-2">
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
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search in ${active.name}…`}
                className="input-neu max-w-md"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
              {visibleProducts.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setOrderProduct(name)}
                  className="neu-sm p-2.5 text-left transition active:scale-[0.98] sm:p-3"
                >
                  <div className="product-img-wrap relative">
                    <Image
                      src={getProductImage(name)}
                      alt={name}
                      fill
                      sizes="(max-width:640px) 45vw, 180px"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-2.5 font-display text-[13px] font-semibold leading-snug text-[var(--navy)] sm:text-sm">
                    {name}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[var(--muted)]">
                    Tap to order
                  </p>
                </button>
              ))}
            </div>

            {visibleProducts.length === 0 && (
              <p className="mt-8 text-center text-sm text-[var(--muted)]">
                No match for “{query}”.
              </p>
            )}
          </div>
        </section>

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
                Prefer the form? Or open any product and order on WhatsApp.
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
                    Phone / WhatsApp
                  </span>
                  <a
                    href="https://wa.me/918637213741"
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

      {orderProduct && (
        <ProductOrderSheet
          product={orderProduct}
          category={active.name}
          onClose={() => setOrderProduct(null)}
        />
      )}
    </div>
  );
}
