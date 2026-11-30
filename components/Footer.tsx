import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-navy/10 bg-navy text-ivory">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo-an.svg"
                alt="Constant AN Co."
                width={40}
                height={28}
                className="h-7 w-auto brightness-0 invert"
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
  );
}
