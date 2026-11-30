import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ivory">
      {/* Lightweight ambient layer (WebGL placeholder – will be replaced by performant canvas) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.07]"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, #0B1C2C 0%, transparent 55%), radial-gradient(ellipse 60% 40% at 90% 80%, #C8A27A 0%, transparent 50%)",
        }}
      />

      {/* Header */}
      <header className="relative z-10 border-b border-navy/8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo-an.png"
              alt="Constant AN Co."
              width={48}
              height={32}
              className="h-8 w-auto object-contain"
              priority
            />
            <span className="font-display text-sm font-semibold tracking-tight text-navy sm:text-base">
              Constant AN Co.
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-navy/80 md:flex">
            <Link href="#products" className="transition hover:text-navy">
              Products
            </Link>
            <Link href="#customisation" className="transition hover:text-navy">
              Customisation
            </Link>
            <Link href="#how-it-works" className="transition hover:text-navy">
              How it works
            </Link>
            <Link href="#contact" className="transition hover:text-navy">
              Contact
            </Link>
          </nav>

          <Link
            href="#quote"
            className="rounded-full bg-navy px-4 py-2 text-sm font-medium text-ivory transition hover:bg-navy-700"
          >
            Request quote
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="relative z-10">
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:pt-28">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-brass">
              Printing · Labels · Packaging
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              Labels & stickers
              <br />
              built for brands
              <br />
              that mean business.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy/70">
              We manufacture custom stickers, product labels and packaging
              solutions for businesses across India. Precision, volume and
              clear communication — from first enquiry to final dispatch.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#quote"
                className="inline-flex items-center justify-center rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-ivory transition hover:bg-navy-700"
              >
                Start an enquiry
              </Link>
              <Link
                href="#products"
                className="inline-flex items-center justify-center rounded-full border border-navy/20 bg-transparent px-7 py-3.5 text-sm font-semibold text-navy transition hover:border-navy/40 hover:bg-navy/5"
              >
                View products
              </Link>
            </div>
          </div>

          {/* Trust / positioning strip */}
          <div className="mt-20 grid grid-cols-2 gap-6 border-t border-navy/10 pt-10 sm:grid-cols-4">
            {[
              { label: "Focus", value: "B2B & Bulk" },
              { label: "Coverage", value: "Pan-India" },
              { label: "Payment", value: "50% Advance" },
              { label: "Base", value: "Odisha" },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xs font-medium uppercase tracking-wider text-navy/45">
                  {item.label}
                </p>
                <p className="mt-1 font-display text-lg font-medium text-navy">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Products preview */}
        <section
          id="products"
          className="border-t border-navy/8 bg-navy/[0.02] py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-12 max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
                What we make
              </h2>
              <p className="mt-4 text-navy/65">
                From product labels to die-cut promotional stickers — we handle
                the materials, shapes and finishes your brand needs.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="rounded-2xl border border-navy/8 bg-ivory p-6 transition hover:border-navy/15"
                >
                  <h3 className="font-display text-lg font-semibold text-navy">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/60">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Customisation */}
        <section id="customisation" className="py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
                  Built around your specs
                </h2>
                <p className="mt-4 text-navy/65">
                  Send your artwork, dimensions and material preferences. We
                  work with you on shape, finish and quantity so the final
                  labels match your product and process.
                </p>
                <ul className="mt-8 space-y-3 text-sm text-navy/75">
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
              <div className="rounded-2xl border border-navy/10 bg-navy/[0.03] p-8 sm:p-10">
                <p className="text-sm font-medium uppercase tracking-wider text-brass">
                  Payment structure
                </p>
                <p className="mt-3 font-display text-2xl font-semibold text-navy">
                  50% advance after design approval
                </p>
                <p className="mt-2 text-navy/60">
                  Remaining 50% before dispatch. Clear stages, no surprises.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="border-t border-navy/8 bg-navy/[0.02] py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              How it works
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
                  text: "Print, finish, check quality, then balance before ship.",
                },
              ].map((s) => (
                <div key={s.step}>
                  <p className="font-display text-sm font-medium text-brass">
                    {s.step}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-navy">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/60">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote CTA */}
        <section id="quote" className="py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="rounded-3xl bg-navy px-8 py-14 text-center text-ivory sm:px-12">
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to discuss your labels?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-ivory/70">
                Tell us what you need. We’ll come back with a clear quotation
                and next steps.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="mailto:constantanco@storzen.io"
                  className="inline-flex items-center justify-center rounded-full bg-ivory px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-ivory-100"
                >
                  Email us
                </a>
                <a
                  href="tel:+918637213741"
                  className="inline-flex items-center justify-center rounded-full border border-ivory/30 px-7 py-3.5 text-sm font-semibold text-ivory transition hover:border-ivory/50"
                >
                  +91 86372 13741
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / footer */}
        <footer
          id="contact"
          className="border-t border-navy/10 bg-navy text-ivory"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <div className="flex items-center gap-3">
                  <Image
                    src="/logo-an.png"
                    alt="Constant AN Co."
                    width={40}
                    height={28}
                    className="h-7 w-auto object-contain brightness-0 invert"
                  />
                  <span className="font-display text-base font-semibold">
                    Constant AN Co.
                  </span>
                </div>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
                  Custom stickers, labels and packaging solutions for businesses
                  across India.
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ivory/40">
                  Address
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                  Haladia, Thakurpatna
                  <br />
                  Kendrapara, Odisha – 754250
                  <br />
                  India
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ivory/40">
                  Contact
                </p>
                <p className="mt-2 text-sm text-ivory/75">
                  <a
                    href="mailto:constantanco@storzen.io"
                    className="hover:text-ivory"
                  >
                    constantanco@storzen.io
                  </a>
                </p>
                <p className="mt-1 text-sm text-ivory/75">
                  <a href="tel:+918637213741" className="hover:text-ivory">
                    +91 86372 13741
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/40 sm:flex-row sm:items-center">
              <p>© {new Date().getFullYear()} Constant AN Co. All rights reserved.</p>
              <p className="text-ivory/30">
                Founder: Sek Abdul Numan · Co-Founder: Abrar Alli Khan
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
