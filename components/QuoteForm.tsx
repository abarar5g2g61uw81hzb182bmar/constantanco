"use client";

import { useState, type FormEvent } from "react";

export default function QuoteForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="neu-inset px-6 py-10 text-center">
        <p className="font-display text-lg font-semibold text-[var(--navy)]">
          Enquiry received
        </p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          We will reply with a quotation and next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">
            Name / Business
          </span>
          <input required name="name" className="input-neu" placeholder="Your name" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">Phone</span>
          <input
            required
            name="phone"
            type="tel"
            className="input-neu"
            placeholder="+91"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">Email</span>
        <input
          required
          name="email"
          type="email"
          className="input-neu"
          placeholder="you@business.com"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">
            Product type
          </span>
          <input
            name="product"
            className="input-neu"
            placeholder="e.g. Die-cut stickers"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">
            Quantity
          </span>
          <input name="qty" className="input-neu" placeholder="Approx. units" />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">
          Delivery PIN / city
        </span>
        <input name="location" className="input-neu" placeholder="PIN or city" />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold text-[var(--ink)]/70">Notes</span>
        <textarea
          name="notes"
          rows={3}
          className="input-neu !rounded-2xl resize-none"
          placeholder="Material, size, artwork notes…"
        />
      </label>
      <button type="submit" className="neu-btn-fill w-full py-3 text-sm font-semibold">
        Submit enquiry
      </button>
      <p className="text-center text-xs text-[var(--muted)]">
        50% advance after design approval · Balance before dispatch
      </p>
    </form>
  );
}
