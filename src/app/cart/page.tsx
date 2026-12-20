"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice, parseImages } from "@/lib/format";

interface CartItemView {
  id: string;
  quantity: number;
  variant: {
    id: string;
    color: string;
    size: string;
    product: {
      slug: string;
      name: string;
      priceCents: number;
      images: string;
    };
  };
}

export default function CartPage() {
  const [items, setItems] = useState<CartItemView[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      const data = await res.json();
      setItems(data.items || []);
      setSubtotal(data.subtotalCents || 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const updateQty = async (itemId: string, quantity: number) => {
    await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, quantity }),
    });
    window.dispatchEvent(new Event("ammaze-cart-updated"));
    loadCart();
  };

  const removeItem = async (itemId: string) => {
    await fetch(`/api/cart?itemId=${itemId}`, { method: "DELETE" });
    window.dispatchEvent(new Event("ammaze-cart-updated"));
    loadCart();
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-24 text-neutral-950">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <h1 className="text-4xl font-semibold tracking-tight">Your Bag</h1>

        {loading ? (
          <p className="mt-12 text-neutral-500">Loading your bag...</p>
        ) : items.length === 0 ? (
          <div className="mt-16 rounded-3xl border border-neutral-200 bg-[#f5f5f7] p-16 text-center">
            <p className="text-lg font-medium text-neutral-900">Your bag is empty.</p>
            <p className="mt-2 text-sm text-neutral-500">
              Explore our heavyweight essentials to get started.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full bg-black px-7 py-3 text-sm font-medium text-white"
            >
              Shop Collection
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              {items.map((item) => {
                const cover = parseImages(item.variant.product.images)[0] || "/products/tee-obsidian.jpg";
                return (
                  <div
                    key={item.id}
                    className="flex gap-5 rounded-3xl border border-neutral-200 p-4"
                  >
                    <img
                      src={cover}
                      alt={item.variant.product.name}
                      className="h-28 w-24 rounded-2xl object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link
                            href={`/products/${item.variant.product.slug}`}
                            className="font-semibold text-neutral-950 hover:underline"
                          >
                            {item.variant.product.name}
                          </Link>
                          <p className="mt-1 text-xs text-neutral-500">
                            {item.variant.color} · Size {item.variant.size}
                          </p>
                        </div>
                        <p className="font-semibold">
                          {formatPrice(item.variant.product.priceCents * item.quantity)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 rounded-full border border-neutral-200 px-3 py-1">
                          <button onClick={() => updateQty(item.id, item.quantity - 1)}>
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, item.quantity + 1)}>
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-neutral-400 hover:text-red-600"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="h-fit rounded-3xl bg-[#f5f5f7] p-8 lg:col-span-4">
              <h2 className="text-lg font-semibold">Order Summary</h2>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Shipping</span>
                  <span className="font-medium">Complimentary</span>
                </div>
                <div className="flex justify-between border-t border-neutral-300 pt-3 text-base font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="mt-8 block w-full rounded-full bg-black py-3.5 text-center text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
