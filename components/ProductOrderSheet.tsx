"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getProductImage } from "@/data/catalogue";

const WA_NUMBER = "918637213741";

type Props = {
  product: string;
  category: string;
  onClose: () => void;
};

export default function ProductOrderSheet({
  product,
  category,
  onClose,
}: Props) {
  const [qty, setQty] = useState("100");
  const [size, setSize] = useState("");
  const [material, setMaterial] = useState("");
  const [design, setDesign] = useState("");
  const [pin, setPin] = useState("");

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  function buildMessage() {
    const lines = [
      `Hi Constant AN Co.,`,
      ``,
      `I want to order:`,
      `Product: ${product}`,
      `Category: ${category}`,
      `Quantity: ${qty || "—"}`,
      size ? `Size: ${size}` : null,
      material ? `Material: ${material}` : null,
      pin ? `Delivery PIN: ${pin}` : null,
      design ? `Design notes: ${design}` : null,
      ``,
      `Please share a quote.`,
    ].filter((x) => x !== null) as string[];
    return lines.join("\n");
  }

  function openWhatsApp() {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={`Order ${product}`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-[var(--navy)]/35 backdrop-blur-[2px]"
        aria-label="Close"
        onClick={onClose}
      />

      <div className="relative z-10 max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-[1.75rem] bg-[var(--bg-soft)] shadow-[0_-8px_40px_rgba(30,58,95,0.2)] sm:mx-4 sm:rounded-[1.75rem] sm:shadow-[8px_8px_32px_var(--shadow-dark),-8px_-8px_32px_var(--shadow-light)]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/40 bg-[var(--bg-soft)]/95 px-5 py-3 backdrop-blur">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            Mini order
          </p>
          <button
            type="button"
            onClick={onClose}
            className="neu-btn flex h-9 w-9 items-center justify-center text-sm font-bold text-[var(--navy)]"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="px-5 pb-8 pt-4">
          <div className="flex gap-4">
            <div className="product-img-wrap relative h-24 w-24 shrink-0">
              <Image
                src={getProductImage(product)}
                alt={product}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-bold text-[var(--navy)]">
                {product}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--muted)]">{category}</p>
              <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
                Pricing on quote · 50% after design approval
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <label className="block text-sm">
              <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">
                Quantity *
              </span>
              <input
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                inputMode="numeric"
                className="input-neu"
                placeholder="e.g. 500"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">
                <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">
                  Size
                </span>
                <input
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="input-neu"
                  placeholder="e.g. 5×7 cm"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">
                  Material
                </span>
                <input
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="input-neu"
                  placeholder="Vinyl / paper"
                />
              </label>
            </div>

            <label className="block text-sm">
              <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">
                Delivery PIN
              </span>
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                inputMode="numeric"
                className="input-neu"
                placeholder="6-digit PIN"
              />
            </label>

            <label className="block text-sm">
              <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">
                Design notes
              </span>
              <textarea
                value={design}
                onChange={(e) => setDesign(e.target.value)}
                rows={3}
                className="input-neu !rounded-2xl resize-none"
                placeholder="Colours, shape, upload later on WhatsApp…"
              />
            </label>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={openWhatsApp}
              className="neu-btn-fill flex w-full items-center justify-center gap-2 py-3.5 text-sm font-semibold"
            >
              <span aria-hidden>▶</span>
              Order on WhatsApp
            </button>
            <p className="text-center text-[11px] leading-relaxed text-[var(--muted)]">
              Opens WhatsApp with your details filled. You can attach artwork in
              the chat.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
