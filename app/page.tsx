"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import { ProductIcon } from "@/components/ProductIcons";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const products = [
  { title: "Product Labels", cat: "Labels" },
  { title: "Die-Cut Stickers", cat: "Stickers" },
  { title: "Vinyl Stickers", cat: "Stickers" },
  { title: "Barcode Labels", cat: "Barcode" },
  { title: "QR Code Labels", cat: "Barcode" },
  { title: "Bottle & Jar Labels", cat: "Labels" },
];

const filters = ["All", "Stickers", "Labels", "Barcode"];

const steps = [
  {
    n: "01",
    title: "Enquiry",
    text: "Share product type, quantity, delivery PIN and artwork.",
  },
  {
    n: "02",
    title: "Quote & proof",
    text: "Specs locked. Clear pricing and a design proof in writing.",
  },
  {
    n: "03",
    title: "Advance",
    text: "50% after you approve the design. Order moves to production.",
  },
  {
    n: "04",
    title: "Dispatch",
    text: "Finish, QC, balance payment, then ship pan-India.",
  },
];

export default function HomePage() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? products : products.filter((p) => p.cat === filter);

  return (
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--ink)]">
      <Header />

      <main>
        {/* HERO — soft light blue, not black */}
        <section className="hero-soft px-5 pb-14 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="kicker rise text-[var(--brass)]">
                Printing · Labels · Packaging
              </p>
              <h1 className="rise d1 mt-5 font-display text-[2.45rem] font-semibold leading-[1.05] tracking-tight text-[var(--navy)] sm:text-5xl lg:text-[4.25rem]">
                Build & grow with
                <br />
                scalable print
                <br className="hidden sm:block" /> solutions
              </h1>
              <p className="rise d2 mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
                Custom stickers, labels and packaging for businesses across
                India — made to your artwork, size and material.
              </p>
              <div className="rise d3 mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link href="#quote" className="btn-primary">
                  Get a Quote
                </Link>
                <Link href="#products" className="btn-soft">
                  Products
                </Link>
              </div>
            </div>

            <div className="rise d4 mx-auto mt-10 grid max-w-3xl gap-3 sm:mt-14 sm:grid-cols-3">
              {[
                { label: "Supply", value: "Kendrapara to all India" },
                { label: "Terms", value: "50% after design approval" },
                { label: "Work", value: "B2B · bulk · repeat runs" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="card-premium px-5 py-4 text-left sm:text-center"
                >
                  <p className="kicker text-[var(--brass)]">{item.label}</p>
                  <p className="mt-2 text-sm font-medium text-[var(--navy)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="kicker text-[var(--brass)]">Catalogue</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--navy)] sm:text-4xl">
                  What we print
                </h2>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Stickers & labels made to your spec
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={cn(
                      "chip",
                      filter === f ? "chip-active" : "chip-idle"
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-scroll mt-8">
              {filtered.map((p) => (
                <article key={p.title} className="card-premium p-3 sm:p-4">
                  <div className="product-thumb">
                    <ProductIcon
                      name={p.title}
                      className="h-12 w-12 sm:h-14 sm:w-14"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-semibold text-[var(--navy)]">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">{p.cat}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="how-it-works" className="px-5 pb-8 sm:px-8">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-[rgba(15,39,68,0.06)] bg-white shadow-[0_12px_40px_rgba(15,39,68,0.05)]">
            <div className="border-b border-[rgba(15,39,68,0.06)] px-6 py-8 sm:px-10">
              <p className="kicker text-[var(--brass)]">Process</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--navy)] sm:text-4xl">
                How an order moves
              </h2>
            </div>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li
                  key={s.n}
                  className="border-b border-[rgba(15,39,68,0.06)] px-6 py-8 last:border-b-0 sm:px-8 lg:border-b-0 lg:border-r lg:last:border-r-0"
                >
                  <p className="font-display text-sm font-semibold text-[var(--blue-soft)]">
                    {s.n}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[var(--navy)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* QUOTE */}
        <section id="quote" className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="card-premium p-6 sm:p-8 lg:col-span-4">
              <p className="kicker text-[var(--brass)]">Enquiry</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--navy)] sm:text-4xl">
                Request a quote
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                Tell us the job. We reply with a clear quotation and next
                steps — every run is specced to your artwork.
              </p>
              <div className="mt-8 space-y-4 text-sm">
                <p>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Email
                  </span>
                  <a
                    href="mailto:constantanco@storzen.io"
                    className="mt-1 inline-block font-medium text-[var(--navy)] hover:underline"
                  >
                    constantanco@storzen.io
                  </a>
                </p>
                <p>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Phone
                  </span>
                  <a
                    href="tel:+918637213741"
                    className="mt-1 inline-block font-medium text-[var(--navy)] hover:underline"
                  >
                    +91 86372 13741
                  </a>
                </p>
              </div>
            </div>

            <div className="card-premium p-5 sm:p-8 lg:col-span-8">
              <QuoteForm />
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
