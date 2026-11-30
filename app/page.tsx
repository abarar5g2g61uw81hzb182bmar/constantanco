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
  { n: "01", title: "Enquiry", text: "Product, quantity, delivery PIN and artwork." },
  { n: "02", title: "Quote", text: "Specs locked. Pricing and a proof, in writing." },
  { n: "03", title: "Advance", text: "50% after you approve the design." },
  { n: "04", title: "Dispatch", text: "Balance before we ship. Pan-India." },
];

export default function HomePage() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? products : products.filter((p) => p.cat === filter);

  return (
    <div className="min-h-screen bg-[#f4f1eb] text-[#101820]">
      <Header />

      <main>
        <section className="hero-foot bg-[#07111c] px-5 pb-14 pt-28 text-[#f4f1eb] sm:px-8 sm:pb-20 sm:pt-36">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="kicker rise text-[#b08968]">Printing · Labels · Packaging</p>
              <h1 className="rise d1 mt-5 font-display text-[2.6rem] font-medium leading-[0.95] sm:text-6xl lg:text-[5.1rem]">
                Print that
                <br />
                holds a brand.
              </h1>
              <p className="rise d2 mt-6 max-w-md text-[15px] leading-relaxed text-white/55 sm:text-base">
                Product labels, die-cut stickers and packaging print for businesses
                shipping across India. Made to your artwork, size and material.
              </p>
              <div className="rise d3 mt-8 flex flex-wrap gap-3">
                <Link href="#quote" className="btn-dark !bg-white !text-[#07111c]">
                  Request a quote
                </Link>
                <Link href="#products" className="btn-line">
                  Products
                </Link>
              </div>
            </div>

            <dl className="rise d3 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 text-sm lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <dt className="kicker text-white/35">Supply</dt>
                <dd className="mt-2 text-white/80">Kendrapara to all of India</dd>
              </div>
              <div>
                <dt className="kicker text-white/35">Terms</dt>
                <dd className="mt-2 text-white/80">50% after design approval</dd>
              </div>
              <div>
                <dt className="kicker text-white/35">Work</dt>
                <dd className="mt-2 text-white/80">B2B · bulk · repeat runs</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="products" className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="kicker text-[#b08968]">Catalogue</p>
                <h2 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                  What we print
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={cn("chip", filter === f ? "chip-active" : "chip-idle")}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-scroll mt-8">
              {filtered.map((p) => (
                <article key={p.title} className="panel p-3">
                  <div className="product-thumb">
                    <ProductIcon name={p.title} className="h-14 w-14" />
                  </div>
                  <h3 className="mt-4 font-display text-[13px] font-medium leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5c6b78]">{p.cat}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="px-5 pb-8 sm:px-8">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] bg-white">
            <div className="border-b border-black/5 px-6 py-8 sm:px-10">
              <p className="kicker text-[#b08968]">Process</p>
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">How an order moves</h2>
            </div>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s) => (
                <li key={s.n} className="border-b border-black/5 px-6 py-8 last:border-b-0 sm:px-8 lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <p className="font-display text-xs text-[#b08968]">{s.n}</p>
                  <h3 className="mt-3 font-display text-lg font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c6b78]">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="quote" className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="kicker text-[#b08968]">Enquiry</p>
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">Tell us the job.</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5c6b78]">
                We reply with a quotation and the next proof step. No public price list — every run is specced.
              </p>
              <div className="mt-8 space-y-4 text-sm">
                <p>
                  <span className="block text-xs uppercase tracking-wider text-[#5c6b78]">Email</span>
                  <a href="mailto:constantanco@storzen.io" className="mt-1 inline-block hover:underline">
                    constantanco@storzen.io
                  </a>
                </p>
                <p>
                  <span className="block text-xs uppercase tracking-wider text-[#5c6b78]">Phone</span>
                  <a href="tel:+918637213741" className="mt-1 inline-block hover:underline">
                    +91 86372 13741
                  </a>
                </p>
              </div>
            </div>
            <div className="panel p-5 sm:p-8 lg:col-span-8">
              <QuoteForm />
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
