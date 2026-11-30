"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import LabelFan from "@/components/LabelFan";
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
    <div className="min-h-screen bg-[#f4f6fb] text-[#142033]">
      <Header />

      <main>
        {/* HOME — mockup blue hero */}
        <section className="hero-blue relative overflow-hidden px-5 pb-10 pt-24 text-center text-white sm:px-8 sm:pb-14 sm:pt-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(120,170,230,0.35) 0%, transparent 60%)",
            }}
          />

          <div className="relative mx-auto max-w-lg sm:max-w-xl">
            <h1 className="rise font-display text-[1.85rem] font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Build & grow with
              <br />
              scalable print and
              <br />
              packaging solutions
            </h1>
            <p className="rise d1 mx-auto mt-4 max-w-sm text-[14px] leading-relaxed text-white/60 sm:text-[15px]">
              Custom stickers, labels and packaging for businesses across India.
            </p>

            <div className="rise d2 mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="#quote" className="btn-primary">
                Get a Quote
              </Link>
              <Link href="#products" className="btn-soft">
                Products
              </Link>
            </div>

            <div className="rise d3 mt-10 sm:mt-12">
              <LabelFan />
            </div>

            <p className="rise d4 mt-1 font-display text-base font-semibold text-white sm:text-lg">
              Allows Extreme Margin!
            </p>
            <p className="rise d4 mt-1 text-xs text-white/50 sm:text-sm">
              Manufacturing & supply · Pan-India · B2B and bulk orders
            </p>

            <div className="rise d5 mx-auto mt-8 max-w-sm">
              <div className="glass-hero rounded-2xl px-5 py-4 text-left">
                <p className="text-sm font-semibold text-white">
                  Local + nationwide supply
                </p>
                <p className="mt-0.5 text-xs text-white/55">
                  Kendrapara, Odisha to all of India
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS — white like mockup */}
        <section id="products" className="bg-white px-5 py-14 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0b1c2c] sm:text-3xl">
              Products
            </h2>
            <p className="mt-1.5 text-sm text-[#5a6b7c]">
              Stickers & labels made to your spec
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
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

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((p) => (
                <article key={p.title} className="card-premium p-3 sm:p-4">
                  <div className="product-thumb">
                    <ProductIcon
                      name={p.title}
                      className="h-12 w-12 brightness-0 invert sm:h-14 sm:w-14"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-semibold text-[#0b1c2c]">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#5a6b7c]">{p.cat}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="how-it-works" className="bg-[#f4f6fb] px-5 py-14 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-[rgba(15,39,68,0.05)] bg-white shadow-[0_12px_40px_rgba(15,39,68,0.05)]">
            <div className="border-b border-[rgba(15,39,68,0.05)] px-6 py-8 sm:px-10">
              <p className="kicker text-[#5b8fd4]">Process</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0b1c2c] sm:text-3xl">
                How an order moves
              </h2>
            </div>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li
                  key={s.n}
                  className="border-b border-[rgba(15,39,68,0.05)] px-6 py-8 last:border-b-0 sm:px-8 lg:border-b-0 lg:border-r lg:last:border-r-0"
                >
                  <p className="font-display text-sm font-semibold text-[#5b8fd4]">
                    {s.n}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0b1c2c]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5a6b7c]">
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* QUOTE */}
        <section id="quote" className="bg-white px-5 py-14 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-12">
            <div className="card-premium p-6 sm:p-8 lg:col-span-4">
              <h2 className="font-display text-2xl font-bold text-[#0b1c2c] sm:text-3xl">
                Request a quote
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5a6b7c]">
                Tell us the job. We reply with a clear quotation and next steps.
              </p>
              <div className="mt-7 space-y-3 text-sm">
                <p>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5a6b7c]">
                    Email
                  </span>
                  <a
                    href="mailto:constantanco@storzen.io"
                    className="mt-1 inline-block font-medium text-[#0b1c2c] hover:underline"
                  >
                    constantanco@storzen.io
                  </a>
                </p>
                <p>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#5a6b7c]">
                    Phone
                  </span>
                  <a
                    href="tel:+918637213741"
                    className="mt-1 inline-block font-medium text-[#0b1c2c] hover:underline"
                  >
                    +91 86372 13741
                  </a>
                </p>
              </div>
            </div>

            <div className="card-premium p-5 sm:p-7 lg:col-span-8">
              <QuoteForm />
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
