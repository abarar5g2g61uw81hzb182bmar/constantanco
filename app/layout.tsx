import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Constant AN Co. | Custom Stickers, Labels & Packaging",
  description:
    "B2B custom sticker, label and packaging solutions for brands across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
