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
    try {
      await new Promise((r) => setTimeout(r, 900));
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
      <div className="flex flex-col items-center py-8 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-pale">
          <svg
            className="h-6 w-6 text-[#3b6ba5]"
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
        <h3 className="font-display text-lg font-semibold text-navy">
          Enquiry received
        </h3>
        <p className="mt-2 max-w-xs text-sm text-navy/55">
          We’ll review the details and get back to you shortly with next steps.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-medium text-[#3b6ba5] hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" required>
          <input
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="input-soft"
            placeholder="Full name"
          />
        </Field>
        <Field label="Business name">
          <input
            name="business"
            value={form.business}
            onChange={handleChange}
            className="input-soft"
            placeholder="Company / brand"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email" required>
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="input-soft"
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
            className="input-soft"
            placeholder="+91 ..."
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Delivery PIN code">
          <input
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            className="input-soft"
            placeholder="6-digit PIN"
            maxLength={6}
          />
        </Field>
        <Field label="Product type">
          <select
            name="product"
            value={form.product}
            onChange={handleChange}
            className={cn("input-soft", "appearance-none")}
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
          className="input-soft"
          placeholder="e.g. 5,000 labels"
        />
      </Field>

      <Field label="Details / requirements">
        <textarea
          name="message"
          rows={3}
          value={form.message}
          onChange={handleChange}
          className={cn("input-soft", "resize-y")}
          placeholder="Material, size, shape, finish, or any other notes…"
        />
      </Field>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-navy/40">
          50% advance after design approval · Balance before dispatch
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary px-6 py-3 text-sm font-semibold disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Submit enquiry"}
        </button>
      </div>

      {status === "error" && (
        <p className="text-sm text-red-500">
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
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-navy/45">
        {label}
        {required && <span className="text-[#5b8fd4]"> *</span>}
      </span>
      {children}
    </label>
  );
}
