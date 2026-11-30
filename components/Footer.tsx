import Image from "next/image";

const LOGO = "/file_00000000e36c8208be17e4bffacc931a.png";

export default function Footer() {
  return (
    <footer id="contact" className="px-4 pb-8 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-[rgba(15,39,68,0.06)] bg-white px-6 py-12 shadow-[0_12px_40px_rgba(15,39,68,0.06)] sm:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={LOGO}
                alt="Constant AN Co."
                width={140}
                height={44}
                className="h-8 w-auto object-contain"
              />
              <span className="font-display text-sm font-semibold text-[var(--navy)]">
                Constant AN Co.
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              Labels, stickers and packaging print for brands that ship across
              India.
            </p>
          </div>

          <div>
            <p className="kicker text-[var(--brass)]">Studio</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--navy)]/75">
              Haladia, Thakurpatna
              <br />
              Kendrapara, Odisha 754250
            </p>
          </div>

          <div>
            <p className="kicker text-[var(--brass)]">Contact</p>
            <p className="mt-3 text-sm text-[var(--navy)]/75">
              <a
                href="mailto:constantanco@storzen.io"
                className="hover:text-[var(--navy)]"
              >
                constantanco@storzen.io
              </a>
            </p>
            <p className="mt-1 text-sm text-[var(--navy)]/75">
              <a href="tel:+918637213741" className="hover:text-[var(--navy)]">
                +91 86372 13741
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[rgba(15,39,68,0.06)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Constant AN Co.</p>
          <p>Sek Abdul Numan · Abrar Alli Khan</p>
        </div>
      </div>
    </footer>
  );
}
