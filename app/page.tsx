import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Soft blue ambient */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#5b8fd4]/12 blur-3xl" />
        <div className="absolute -right-32 top-40 h-[400px] w-[400px] rounded-full bg-[#1e3a5f]/8 blur-3xl" />
        <div className="absolute bottom-20 left-1/3 h-72 w-72 rounded-full bg-[#C8A27A]/8 blur-3xl" />
      </div>

      <Header />

      <main className="relative z-10">
        {/* ===== HERO — Flowfi style ===== */}
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:pt-14">
          <div className="hero-panel relative overflow-hidden px-6 py-12 text-center text-white sm:px-10 sm:py-16 lg:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(91,143,212,0.35) 0%, transparent 60%)",
              }}
            />

            <div className="relative">
              <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
                Printing · Labels · Packaging
              </p>
              <h1 className="animate-fade-up delay-1 mx-auto mt-4 max-w-2xl font-display text-[2.1rem] font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
                Labels & stickers
                <br />
                built for brands
                <br />
                that mean business.
              </h1>
              <p className="animate-fade-up delay-2 mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-white/55">
                Custom product labels, die-cut stickers and packaging solutions
                for businesses across India.
              </p>

              <div className="animate-fade-up delay-3 mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="#quote"
                  className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Start an enquiry
                </Link>
                <Link
                  href="#products"
                  className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                >
                  View products
                </Link>
              </div>

              {/* Floating product cards — 3D depth vibe */}
              <div className="animate-fade-up delay-4 relative mx-auto mt-12 flex max-w-lg items-end justify-center gap-3 sm:mt-14 sm:gap-4">
                <div className="float-card hidden w-28 -rotate-6 p-3 text-left sm:block">
                  <div className="h-1.5 w-8 rounded-full bg-brass/80" />
                  <p className="mt-2 text-[11px] font-semibold text-navy">
                    Die-Cut
                  </p>
                  <p className="mt-0.5 text-[10px] text-navy/50">Custom shape</p>
                </div>
                <div className="float-card z-10 w-36 p-4 text-left sm:w-40">
                  <div className="h-1.5 w-10 rounded-full bg-[#5b8fd4]" />
                  <p className="mt-2.5 text-xs font-semibold text-navy">
                    Product Labels
                  </p>
                  <p className="mt-0.5 text-[11px] text-navy/50">
                    Bottle · Jar · Box
                  </p>
                  <div className="mt-3 flex gap-1">
                    <span className="rounded-full bg-blue-pale px-2 py-0.5 text-[9px] font-medium text-blue-mid">
                      Bulk
                    </span>
                    <span className="rounded-full bg-[#f5efe6] px-2 py-0.5 text-[9px] font-medium text-brass">
                      Custom
                    </span>
                  </div>
                </div>
                <div className="float-card hidden w-28 rotate-6 p-3 text-left sm:block">
                  <div className="h-1.5 w-8 rounded-full bg-navy/30" />
                  <p className="mt-2 text-[11px] font-semibold text-navy">
                    Barcode
                  </p>
                  <p className="mt-0.5 text-[10px] text-navy/50">QR · SKU</p>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-fade-up delay-5 mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-navy/45">
            <span>
              <strong className="text-navy">B2B</strong> focus
            </span>
            <span>
              <strong className="text-navy">Pan-India</strong> supply
            </span>
            <span>
              <strong className="text-navy">50%</strong> advance
            </span>
            <span>
              Based in <strong className="text-navy">Odisha</strong>
            </span>
          </div>
        </section>

        {/* ===== PRODUCTS ===== */}
        <section id="products" className="px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 max-w-xl">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                What we make
              </h2>
              <p className="mt-3 text-navy/55">
                Materials, shapes and finishes your brand needs.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Product Labels",
                  desc: "Bottle, jar, cosmetics, food packaging and brand identity labels.",
                },
                {
                  title: "Die-Cut Stickers",
                  desc: "Custom shapes, logo stickers and promotional cut-to-shape work.",
                },
                {
                  title: "Barcode & QR Labels",
                  desc: "Readable codes for inventory, packaging and product tracking.",
                },
                {
                  title: "Vinyl & PVC Stickers",
                  desc: "Durable materials for outdoor, packaging and branding use.",
                },
                {
                  title: "Paper Stickers",
                  desc: "Sheet stickers, promotional runs and everyday labelling.",
                },
                {
                  title: "Custom Packaging Labels",
                  desc: "Labels designed around your packaging line and brand system.",
                },
              ].map((card) => (
                <div key={card.title} className="card-3d p-5 sm:p-6">
                  <div className="mb-3 h-1.5 w-8 rounded-full bg-gradient-to-r from-[#5b8fd4] to-brass" />
                  <h3 className="font-display text-base font-semibold text-navy">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/55">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CUSTOMISATION ===== */}
        <section id="customisation" className="px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-stretch gap-4 lg:grid-cols-5 lg:gap-5">
              <div className="card-3d-static p-6 sm:p-8 lg:col-span-3">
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
        <section id="how-it-works" className="px-4 py-14 sm:px-6 sm:py-16">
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
        <section id="quote" className="px-4 py-14 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-4 lg:grid-cols-5 lg:gap-5">
              <div className="card-3d-static p-6 sm:p-8 lg:col-span-2">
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

              <div className="card-3d-static p-5 sm:p-7 lg:col-span-3">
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
