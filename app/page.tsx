import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero3D from "@/components/Hero3D";
import QuoteForm from "@/components/QuoteForm";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F7F5F2]">
      {/* Soft ambient blobs */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-brass/10 blur-3xl" />
        <div className="absolute -right-20 top-40 h-96 w-96 rounded-full bg-navy/5 blur-3xl" />
        <div className="absolute bottom-40 left-1/3 h-64 w-64 rounded-full bg-brass/8 blur-3xl" />
      </div>

      <Header />

      <main className="relative z-10">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:pt-16">
          <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-5">
              <div className="soft-card p-5 sm:p-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                  Printing · Labels · Packaging
                </p>
                <h1 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
                  Labels & stickers
                  <br />
                  built for brands
                  <br />
                  that mean business.
                </h1>
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-navy/60">
                  Custom product labels, die-cut stickers and packaging
                  solutions for businesses across India.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="#quote"
                    className="neu-btn-dark px-5 py-2.5 text-sm font-semibold sm:px-6 sm:py-3"
                  >
                    Start an enquiry
                  </Link>
                  <Link
                    href="#products"
                    className="neu-btn px-5 py-2.5 text-sm font-semibold text-navy sm:px-6 sm:py-3"
                  >
                    View products
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-navy/50">
                  <span>
                    <span className="text-navy">B2B</span> focus
                  </span>
                  <span>
                    <span className="text-navy">Pan-India</span> supply
                  </span>
                  <span>
                    <span className="text-navy">50%</span> advance
                  </span>
                </div>
              </div>
            </div>

            {/* 3D — constrained height on mobile */}
            <div className="lg:col-span-7">
              <div className="soft-card relative overflow-hidden p-2 sm:p-4">
                <div className="relative mx-auto h-[220px] w-full max-w-md sm:h-[280px] sm:max-w-none md:h-[320px] lg:h-[380px]">
                  <Hero3D />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 max-w-xl sm:mb-10">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                What we make
              </h2>
              <p className="mt-3 text-navy/55">
                Materials, shapes and finishes your brand needs — from product
                labels to die-cut stickers.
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
                <div
                  key={card.title}
                  className="soft-card p-5 transition hover:-translate-y-0.5 hover:shadow-lg sm:p-6"
                >
                  <div className="mb-3 h-1.5 w-8 rounded-full bg-brass/70" />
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

        {/* Customisation */}
        <section id="customisation" className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-stretch gap-4 lg:grid-cols-5 lg:gap-5">
              <div className="soft-card p-5 sm:p-8 lg:col-span-3">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                  Built around your specs
                </h2>
                <p className="mt-3 max-w-md text-navy/55">
                  Send your artwork, dimensions and material preferences. We
                  match shape, finish and quantity to your product.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-navy/70 sm:mt-7">
                  {[
                    "Your artwork or our suggested templates",
                    "Custom dimensions and die-cut shapes",
                    "Material options (paper, vinyl, PVC and more)",
                    "Bulk and recurring order support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass rounded-3xl p-5 sm:p-8 lg:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-brass">
                  Payment structure
                </p>
                <p className="mt-3 font-display text-xl font-semibold leading-snug text-navy sm:text-2xl">
                  50% advance after design approval
                </p>
                <p className="mt-3 text-sm text-navy/55">
                  Remaining 50% before dispatch. Clear stages, no surprises.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
              How it works
            </h2>
            <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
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
                <div key={s.step} className="soft-card p-5 sm:p-6">
                  <p className="font-display text-sm font-semibold text-brass">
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

        {/* Quote */}
        <section id="quote" className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-4 lg:grid-cols-5 lg:gap-5">
              <div className="soft-card p-5 sm:p-8 lg:col-span-2">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                  Request a quote
                </h2>
                <p className="mt-3 text-navy/55">
                  Tell us what you need. We’ll reply with a clear quotation and
                  next steps.
                </p>
                <div className="mt-6 space-y-3 text-sm text-navy/65 sm:mt-7">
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

              <div className="soft-card p-5 sm:p-7 lg:col-span-3">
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
