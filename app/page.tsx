"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import LabelFan from "@/components/LabelFan";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const products = [
  { title: "Product Labels", cat: "Labels", price: "From ₹0.80 /pc" },
  { title: "Die-Cut Stickers", cat: "Stickers", price: "From ₹1.20 /pc" },
  { title: "Vinyl Stickers", cat: "Stickers", price: "From ₹1.50 /pc" },
  { title: "Barcode Labels", cat: "Barcode", price: "From ₹0.60 /pc" },
  { title: "QR Code Labels", cat: "Barcode", price: "From ₹0.70 /pc" },
  { title: "Bottle & Jar Labels", cat: "Labels", price: "From ₹1.00 /pc" },
];

const filters = ["All", "Stickers", "Labels", "Barcode"];

export default function HomePage() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? products : products.filter((p) => p.cat === filter);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Header />

      <main>
        {/* ===== HERO — full blue, mockup style ===== */}
        <section className="hero-blue relative overflow-hidden pb-10 pt-24 text-center text-white sm:pb-14 sm:pt-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% 20%, rgba(91,143,212,0.3) 0%, transparent 55%)",
            }}
          />

          <div className="relative mx-auto max-w-lg px-5 sm:max-w-xl">
            <h1 className="animate-fade-up font-display text-[1.85rem] font-semibold leading-[1.15] tracking-tight sm:text-4xl">
              Build & grow with
              <br />
              scalable print and
              <br />
              packaging solutions
            </h1>
            <p className="animate-fade-up delay-1 mx-auto mt-4 max-w-sm text-[14px] leading-relaxed text-white/55 sm:text-[15px]">
              Custom stickers, labels and packaging for businesses across India.
            </p>

            <div className="animate-fade-up delay-2 mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#quote"
                className="btn-dark px-6 py-3 text-sm font-semibold"
              >
                Get a Quote
              </Link>
              <Link
                href="#products"
                className="btn-light px-6 py-3 text-sm font-semibold"
              >
                Products
              </Link>
            </div>

            <div className="animate-fade-up delay-3 mt-10 sm:mt-12">
              <LabelFan />
            </div>

            <p className="animate-fade-up delay-4 mt-2 font-display text-base font-semibold text-white sm:text-lg">
              Allows Extreme Margin!
            </p>
            <p className="animate-fade-up delay-4 mt-1 text-xs text-white/45 sm:text-sm">
              Manufacturing & supply · Pan-India · B2B and bulk orders
            </p>
          </div>

          <div className="relative z-10 mx-auto mt-8 max-w-sm px-5 sm:mt-10 sm:max-w-md">
            <div className="card-soft animate-fade-up delay-5 px-5 py-4 text-left">
              <p className="text-sm font-semibold text-navy">
                Local + nationwide supply
              </p>
              <p className="mt-0.5 text-xs text-navy/50">
                Kendrapara, Odisha to all of India
              </p>
            </div>
          </div>
        </section>

        {/* ===== PRODUCTS ===== */}
        <section id="products" className="bg-[#f4f6fb] px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              Products
            </h2>
            <p className="mt-1.5 text-sm text-navy/50">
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

            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {filtered.map((p) => (
                <div key={p.title} className="card-3d overflow-hidden p-3 sm:p-4">
                  <div className="product-thumb">
                    <div className="h-10 w-10 rounded-lg border-2 border-white/40 bg-white/15 sm:h-12 sm:w-12" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-navy sm:text-[15px]">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-navy/45">{p.price}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CUSTOMISATION ===== */}
        <section id="customisation" className="bg-white px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-stretch gap-4 lg:grid-cols-5 lg:gap-5">
              <div className="card-soft p-6 sm:p-8 lg:col-span-3">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                  Built around your specs
                </h2>
                <p className="mt-3 max-w-md text-navy/55">
                  Send your artwork, dimensions and material preferences. We
                  match shape, finish and quantity to your product.
                </p>
                <ul className="mt-7 space-y-3 text-sm text-navy/70">
                  {[
                    "Your artwork or our suggested templates",
                    "Custom dimensions and die-cut shapes",
                    "Material options (paper, vinyl, PVC and more)",
                    "Bulk and recurring order support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5b8fd4]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-3d flex flex-col justify-center bg-gradient-to-br from-[#1e3a5f] to-[#0B1C2C] p-6 text-white sm:p-8 lg:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  Payment structure
                </p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug sm:text-2xl">
                  50% advance after design approval
                </p>
                <p className="mt-3 text-sm text-white/50">
                  Remaining 50% before dispatch. Clear stages, no surprises.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section id="how-it-works" className="bg-[#f4f6fb] px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              How it works
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Enquiry",
                  text: "Share product type, quantity, location and artwork.",
                },
                {
                  step: "02",
                  title: "Quote & design",
                  text: "We confirm specs, share pricing and refine the design.",
                },
                {
                  step: "03",
                  title: "Advance",
                  text: "50% payment after design approval locks the order.",
                },
                {
                  step: "04",
                  title: "Production & dispatch",
                  text: "Print, finish, quality check, then balance before ship.",
                },
              ].map((s) => (
                <div key={s.step} className="card-3d p-5 sm:p-6">
                  <p className="font-display text-sm font-semibold text-[#5b8fd4]">
                    {s.step}
                  </p>
                  <h3 className="mt-2 font-display text-base font-semibold text-navy">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/55">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== QUOTE ===== */}
        <section id="quote" className="bg-white px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-4 lg:grid-cols-5 lg:gap-5">
              <div className="card-soft p-6 sm:p-8 lg:col-span-2">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                  Request a quote
                </h2>
                <p className="mt-3 text-navy/55">
                  Tell us what you need. We’ll reply with a clear quotation and
                  next steps.
                </p>
                <div className="mt-7 space-y-3 text-sm text-navy/65">
                  <p>
                    <span className="font-medium text-navy">Email</span>
                    <br />
                    <a
                      href="mailto:constantanco@storzen.io"
                      className="hover:underline"
                    >
                      constantanco@storzen.io
                    </a>
                  </p>
                  <p>
                    <span className="font-medium text-navy">Phone</span>
                    <br />
                    <a href="tel:+918637213741" className="hover:underline">
                      +91 86372 13741
                    </a>
                  </p>
                </div>
              </div>

              <div className="card-soft p-5 sm:p-7 lg:col-span-3">
                <QuoteForm />
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
