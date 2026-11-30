"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const products = [
  {
    title: "Product Labels",
    cat: "Labels",
    img: "https://images.unsplash.com/photo-1556767576-5ec41e3239ea?auto=format&fit=crop&w=600&q=80",
    alt: "Assorted product bottles with labels",
  },
  {
    title: "Die-Cut Stickers",
    cat: "Stickers",
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80",
    alt: "Colourful die-cut stickers on a surface",
  },
  {
    title: "Vinyl Stickers",
    cat: "Stickers",
    img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80",
    alt: "Vinyl sticker design mockups",
  },
  {
    title: "Barcode Labels",
    cat: "Barcode",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
    alt: "Warehouse packages with barcode labels",
  },
  {
    title: "QR Code Labels",
    cat: "Barcode",
    img: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=600&q=80",
    alt: "QR code on packaging",
  },
  {
    title: "Bottle & Jar Labels",
    cat: "Labels",
    img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8018?auto=format&fit=crop&w=600&q=80",
    alt: "Glass jars with custom labels",
  },
];

const filters = ["All", "Stickers", "Labels", "Barcode"];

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
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? products : products.filter((p) => p.cat === filter);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header />

      <main>
        {/* HERO */}
        <section className="px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-32">
          <div className="mx-auto max-w-5xl">
            <div className="neu px-6 py-10 text-center sm:px-12 sm:py-14">
              <p className="rise text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                Stickers · Labels · Packaging
              </p>
              <h1 className="rise d1 mt-4 font-display text-[1.85rem] font-bold leading-[1.15] text-[var(--navy)] sm:text-4xl lg:text-[2.85rem]">
                Build & grow with
                <br />
                scalable print solutions
              </h1>
              <p className="rise d2 mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-[var(--muted)] sm:text-[15px]">
                Custom stickers, labels and packaging for businesses across
                India — made to your artwork and material.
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
                  Products
                </Link>
              </div>

              <div className="rise d4 mx-auto mt-10 grid max-w-lg gap-3 sm:grid-cols-3">
                {[
                  { t: "Supply", d: "Odisha → all India" },
                  { t: "Terms", d: "50% after approval" },
                  { t: "Focus", d: "B2B · bulk runs" },
                ].map((x) => (
                  <div key={x.t} className="neu-sm px-4 py-3 text-left sm:text-center">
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
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Catalogue
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[var(--navy)] sm:text-3xl">
                  Products
                </h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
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

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
              {filtered.map((p) => (
                <article key={p.title} className="neu-sm p-3 sm:p-4">
                  <div className="product-img-wrap relative">
                    <Image
                      src={p.img}
                      alt={p.alt}
                      fill
                      sizes="(max-width:640px) 45vw, 200px"
                      className="object-cover"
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
                Tell us the job. We reply with a clear quotation — every run is
                specced to your artwork.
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
