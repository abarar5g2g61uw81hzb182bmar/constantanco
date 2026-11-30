import Image from "next/image";

const LOGO = "/file_00000000e36c8208be17e4bffacc931a.png";

export default function Footer() {
  return (
    <footer id="contact" className="px-4 pb-6 pt-2 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-[1.75rem] bg-[#07111c] px-6 py-12 text-[#f4f1eb] sm:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={LOGO}
                alt="Constant AN Co."
                width={140}
                height={44}
                className="h-8 w-auto object-contain brightness-0 invert"
              />
              <span className="font-display text-sm font-medium">Constant AN Co.</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Labels, stickers and packaging print for brands that ship across India.
            </p>
          </div>

          <div>
            <p className="kicker text-white/35">Studio</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Haladia, Thakurpatna
              <br />
              Kendrapara, Odisha 754250
            </p>
          </div>

          <div>
            <p className="kicker text-white/35">Contact</p>
            <p className="mt-3 text-sm text-white/70">
              <a href="mailto:constantanco@storzen.io" className="hover:text-white">
                constantanco@storzen.io
              </a>
            </p>
            <p className="mt-1 text-sm text-white/70">
              <a href="tel:+918637213741" className="hover:text-white">
                +91 86372 13741
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Constant AN Co.</p>
          <p>Sek Abdul Numan · Abrar Alli Khan</p>
        </div>
      </div>
    </footer>
  );
}
