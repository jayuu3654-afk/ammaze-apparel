"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatPrice } from "@/lib/format";

export default function CheckoutPage() {
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    shippingAddress: "",
    city: "",
    postalCode: "",
    country: "India",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<{ orderNumber: string; totalCents: number } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not place order");
        return;
      }
      setOrder(data.order);
      window.dispatchEvent(new Event("ammaze-cart-updated"));
    } finally {
      setSubmitting(false);
    }
  };

  if (order) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-24 text-neutral-950">
        <div className="mx-auto max-w-lg rounded-3xl bg-[#f5f5f7] p-12 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-black" />
          <h1 className="mt-4 text-3xl font-semibold tracking-tight">Order Confirmed</h1>
          <p className="mt-2 text-sm text-neutral-600">
            Reference <span className="font-semibold text-black">{order.orderNumber}</span> ·{" "}
            {formatPrice(order.totalCents)}
          </p>
          <p className="mt-4 text-xs text-neutral-500">
            We saved your order in the database and updated inventory.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/shop" className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white">
              Continue Shopping
            </Link>
            <Link href="/account" className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium">
              View Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-24 text-neutral-950">
      <div className="mx-auto max-w-xl px-6">
        <h1 className="text-4xl font-semibold tracking-tight">Checkout</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Complimentary express shipping on all AMMAZE orders.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {error && (
            <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
          )}

          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Full Name
            </label>
            <input
              required
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              className="mt-1.5 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Email Address
            </label>
            <input
              required
              type="email"
              value={form.customerEmail}
              onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
              className="mt-1.5 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Shipping Address
            </label>
            <input
              required
              value={form.shippingAddress}
              onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })}
              className="mt-1.5 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                City
              </label>
              <input
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="mt-1.5 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                Postal Code
              </label>
              <input
                required
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                className="mt-1.5 w-full rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-black"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-4 w-full rounded-full bg-black py-4 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-40"
          >
            {submitting ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>
    </div>
  );
}
