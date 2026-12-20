"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { formatPrice } from "@/lib/format";

interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  priceCents: number;
  images: string;
}

export default function WishlistPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/wishlist", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setItems(data.items || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (productId: string) => {
    await fetch("/api/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    load();
  };

  return (
    <div className="min-h-screen bg-[#050506] px-4 pb-24 pt-24 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
          Saved
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Your Wishlist
        </h1>

        {loading ? (
          <p className="mt-12 text-sm text-neutral-400">Loading saved pieces...</p>
        ) : items.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.02] p-12 text-center">
            <Heart className="mx-auto h-8 w-8 text-neutral-600" />
            <p className="mt-4 text-base text-neutral-300">No saved pieces yet.</p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition hover:bg-neutral-200"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => {
              const imgs: string[] = JSON.parse(p.images || "[]");
              return (
                <div
                  key={p.id}
                  className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]"
                >
                  <Link href={`/products/${p.slug}`} className="block aspect-[4/5] bg-neutral-900">
                    {imgs[0] && (
                      <img
                        src={imgs[0]}
                        alt={p.name}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    )}
                  </Link>
                  <div className="flex items-start justify-between p-5">
                    <div>
                      <Link href={`/products/${p.slug}`} className="font-medium text-white hover:underline">
                        {p.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-neutral-400">{p.subtitle}</p>
                      <p className="mt-2 text-sm font-medium text-white">
                        {formatPrice(p.priceCents)}
                      </p>
                    </div>
                    <button
                      onClick={() => remove(p.id)}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs text-neutral-300 transition hover:border-white/50 hover:text-white"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
