"use client";

import { useState, FormEvent } from "react";
import { cn } from "@/lib/utils";

const productTypes = [
  "Product Labels",
  "Die-Cut Stickers",
  "Barcode / QR Labels",
  "Vinyl / PVC Stickers",
  "Paper Stickers",
  "Custom Packaging Labels",
  "Other / Not sure",
];

export default function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );
  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    pincode: "",
    product: "",
    quantity: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Placeholder – later wire to /api/enquiry or email service
    try {
      await new Promise((r) => setTimeout(r, 900));
      // For now just simulate success
      console.log("Enquiry payload:", form);
      setStatus("success");
      setForm({
        name: "",
        business: "",
        email: "",
        phone: "",
        pincode: "",
        product: "",
        quantity: "",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-navy/10 bg-ivory p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-navy/10">
          <svg
            className="h-6 w-6 text-navy"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-display text-xl font-semibold text-navy">
          Enquiry received
        </h3>
        <p className="mt-2 text-sm text-navy/65">
          We’ll review the details and get back to you shortly with next steps.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-brass hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" required>
          <input
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className={inputClass}
            placeholder="Full name"
          />
        </Field>
        <Field label="Business name">
          <input
            name="business"
            value={form.business}
            onChange={handleChange}
            className={inputClass}
            placeholder="Company / brand"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" required>
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="you@company.com"
          />
        </Field>
        <Field label="Phone" required>
          <input
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="+91 ..."
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Delivery PIN code">
          <input
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            className={inputClass}
            placeholder="6-digit PIN"
            maxLength={6}
          />
        </Field>
        <Field label="Product type">
          <select
            name="product"
            value={form.product}
            onChange={handleChange}
            className={cn(inputClass, "appearance-none")}
          >
            <option value="">Select…</option>
            {productTypes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Approximate quantity">
        <input
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
          className={inputClass}
          placeholder="e.g. 5,000 labels"
        />
      </Field>

      <Field label="Details / requirements">
        <textarea
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className={cn(inputClass, "resize-y")}
          placeholder="Material, size, shape, finish, or any other notes…"
        />
      </Field>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-navy/50">
          50% advance after design approval · Balance before dispatch
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-ivory transition hover:bg-navy-700 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Submit enquiry"}
        </button>
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Something went wrong. Please try again or email us directly.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-navy/55">
        {label}
        {required && <span className="text-brass"> *</span>}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-navy/12 bg-ivory px-4 py-3 text-sm text-navy placeholder:text-navy/35 outline-none transition focus:border-navy/30 focus:ring-2 focus:ring-navy/10";
