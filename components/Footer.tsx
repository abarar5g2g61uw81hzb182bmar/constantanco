import Image from "next/image";

const LOGO = "/file_00000000e36c8208be17e4bffacc931a.png";

export default function Footer() {
  return (
    <footer id="contact" className="px-4 pb-8 pt-2 sm:px-6">
      <div className="neu mx-auto max-w-5xl px-6 py-10 sm:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src={LOGO}
                alt="Constant AN Co."
                width={120}
                height={40}
                className="h-7 w-auto object-contain"
              />
              <span className="font-display text-sm font-semibold text-[var(--navy)]">
                Constant AN Co.
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              Custom stickers, labels and packaging for businesses across India.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              Studio
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/80">
              Haladia, Thakurpatna
              <br />
              Kendrapara, Odisha 754250
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              Contact
            </p>
            <p className="mt-2 text-sm text-[var(--ink)]/80">
              <a href="mailto:constantanco@storzen.io" className="hover:underline">
                constantanco@storzen.io
              </a>
            </p>
            <p className="mt-1 text-sm text-[var(--ink)]/80">
              <a href="tel:+918637213741" className="hover:underline">
                +91 86372 13741
              </a>
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-1 border-t border-white/40 pt-5 text-xs text-[var(--muted)] sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Constant AN Co.</p>
          <p>Sek Abdul Numan · Abrar Alli Khan</p>
        </div>
      </div>
    </footer>
  );
}
