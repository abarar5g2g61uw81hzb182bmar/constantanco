import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Constant AN Co. | Custom Stickers, Labels & Packaging",
    template: "%s | Constant AN Co.",
  },
  description:
    "B2B custom sticker, label and packaging solutions. Precision printing for brands across India. Product labels, die-cut stickers, barcode & QR labels.",
  keywords: [
    "custom sticker printing India",
    "product label manufacturer",
    "packaging stickers",
    "die cut stickers",
    "barcode labels",
    "QR code stickers",
    "bulk sticker manufacturer",
    "Odisha printing",
  ],
  authors: [{ name: "Constant AN Co." }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Constant AN Co.",
    title: "Constant AN Co. | Custom Stickers, Labels & Packaging",
    description:
      "B2B custom sticker, label and packaging solutions for brands across India.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${unbounded.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
