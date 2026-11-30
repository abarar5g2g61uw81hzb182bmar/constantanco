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

export default function HomePage() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? products : products.filter((p) => p.cat === filter);

  return (
    <div className="relative min-h-screen overflow-x-hidden page-load">
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="liquid-blob absolute -left-32 top-20 h-80 w-80 bg-[#5b8fd4]"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="liquid-blob absolute -right-24 top-1/3 h-96 w-96 bg-[#1e3a5f]"
          style={{ animationDelay: "-4s", opacity: 0.2 }}
        />
        <div
          className="liquid-blob absolute bottom-32 left-1/4 h-64 w-64 bg-[#C8A27A]"
          style={{ animationDelay: "-7s", opacity: 0.18 }}
        />
      </div>

      <Header />

      <main className="relative z-10">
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
            <h1 className="animate-fade-up font-display text-[1.9rem] font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]">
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
              <Link href="#quote" className="btn-dark px-6 py-3 text-sm font-semibold">
                Get a Quote
              </Link>
              <Link href="#products" className="btn-light px-6 py-3 text-sm font-semibold">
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
            <div className="liquid-glass animate-fade-up delay-5 rounded-2xl px-5 py-4 text-left">
              <p className="text-sm font-semibold text-white">
                Local + nationwide supply
              </p>
              <p className="mt-0.5 text-xs text-white/55">
                Kendrapara, Odisha to all of India
              </p>
            </div>
          </div>
        </section>

        <section id="products" className="section-round bg-[#eef2f8] px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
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
                  className={cn("chip", filter === f ? "chip-active" : "chip-idle")}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="h-scroll mt-6">
              {filtered.map((p) => (
                <div key={p.title} className="card-liquid p-3 sm:p-4">
                  <div className="product-thumb">
                    <ProductIcon name={p.title} className="h-12 w-12 sm:h-14 sm:w-14" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-semibold text-navy sm:text-[15px]">
                    {p.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-navy/45">{p.cat}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section-round bg-white px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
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
                <div key={s.step} className="card-liquid p-5 sm:p-6">
                  <p className="font-display text-sm font-semibold text-[#5b8fd4]">
                    {s.step}
                  </p>
                  <h3 className="mt-2 font-display text-base font-semibold text-navy">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/55">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-4 lg:grid-cols-5 lg:gap-5">
              <div className="card-liquid p-6 sm:p-8 lg:col-span-2">
                <h2 className="font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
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

              <div className="card-liquid p-5 sm:p-7 lg:col-span-3">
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
