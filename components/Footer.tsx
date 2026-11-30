import Image from "next/image";

const LOGO = "/file_00000000e36c8208be17e4bffacc931a.png";

export default function Footer() {
  return (
    <footer id="contact" className="px-4 pb-8 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="hero-panel px-6 py-12 text-white sm:px-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5">
                <Image
                  src={LOGO}
                  alt="Constant AN Co."
                  width={36}
                  height={36}
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-white/20"
                />
                <span className="font-display text-base font-semibold">
                  Constant AN Co.
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
                Custom stickers, labels and packaging solutions for businesses
                across India.
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-white/30">
                Address
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Haladia, Thakurpatna
                <br />
                Kendrapara, Odisha – 754250
                <br />
                India
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-white/30">
                Contact
              </p>
              <p className="mt-2 text-sm text-white/65">
                <a
                  href="mailto:constantanco@storzen.io"
                  className="hover:text-white"
                >
                  constantanco@storzen.io
                </a>
              </p>
              <p className="mt-1 text-sm text-white/65">
                <a href="tel:+918637213741" className="hover:text-white">
                  +91 86372 13741
                </a>
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/30 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Constant AN Co. All rights reserved.</p>
            <p className="text-white/20">
              Founder: Sek Abdul Numan · Co-Founder: Abrar Alli Khan
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
