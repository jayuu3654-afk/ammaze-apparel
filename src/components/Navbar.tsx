"use client";

import Link from "next/link";
import { ShoppingBag, User, Search, Heart, X } from "lucide-react";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";

interface SearchProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  priceCents: number;
  images: string;
}

export default function Navbar() {
  const [bagCount, setBagCount] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [allProducts, setAllProducts] = useState<SearchProduct[]>([]);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await fetch("/api/cart", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          const count = (data.items || []).reduce(
            (sum: number, item: { quantity: number }) => sum + item.quantity,
            0
          );
          setBagCount(count);
        }
      } catch {
        // ignore network errors during initial render
      }
    };
    fetchCount();
    const handler = () => fetchCount();
    window.addEventListener("ammaze-cart-updated", handler);
    return () => window.removeEventListener("ammaze-cart-updated", handler);
  }, []);

  useEffect(() => {
    if (!searchOpen || allProducts.length > 0) return;
    fetch("/api/products")
      .then((r) => (r.ok ? r.json() : { products: [] }))
      .then((d) => setAllProducts(d.products || d || []))
      .catch(() => {});
  }, [searchOpen, allProducts.length]);

  const filtered = query.trim()
    ? allProducts.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      })
    : allProducts.slice(0, 4);

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            className="text-sm font-semibold tracking-[0.28em] text-white transition hover:opacity-80"
          >
            AMMAZE
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-medium tracking-wide text-white/75 md:flex">
            <Link href="/shop" className="transition hover:text-white">
              Shop All
            </Link>
            <Link href="/shop?category=TEES" className="transition hover:text-white">
              Tees
            </Link>
            <Link href="/shop?category=HOODIES" className="transition hover:text-white">
              Hoodies
            </Link>
            <Link href="/shop?category=JACKETS" className="transition hover:text-white">
              Outerwear
            </Link>
            <Link href="/compare" className="transition hover:text-white">
              Compare
            </Link>
            <Link href="/#craft" className="transition hover:text-white">
              Craft
            </Link>
          </nav>

          <div className="flex items-center gap-4 text-white/80 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="transition hover:text-white"
            >
              <Search className="h-4 w-4" />
            </button>
            <Link href="/wishlist" aria-label="Wishlist" className="transition hover:text-white">
              <Heart className="h-4 w-4" />
            </Link>
            <Link href="/account" aria-label="Account" className="transition hover:text-white">
              <User className="h-4 w-4" />
            </Link>
            <Link
              href="/cart"
              aria-label="Shopping Bag"
              className="relative transition hover:text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              {bagCount > 0 && (
                <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-semibold text-black">
                  {bagCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-md"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0b0b0d] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 text-neutral-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tees, hoodies, jackets..."
                className="w-full bg-transparent text-sm text-white placeholder-neutral-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close Search"
                className="rounded-full p-1 text-neutral-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-3">
              {filtered.length === 0 ? (
                <p className="p-6 text-center text-sm text-neutral-500">
                  No pieces matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {filtered.map((p) => {
                    const imgs: string[] = JSON.parse(p.images || "[]");
                    return (
                      <Link
                        key={p.id}
                        href={`/products/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-white/5"
                      >
                        <div className="h-14 w-12 shrink-0 overflow-hidden rounded-xl bg-neutral-900">
                          {imgs[0] && (
                            <img src={imgs[0]} alt={p.name} className="h-full w-full object-cover" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-white">{p.name}</p>
                          <p className="truncate text-xs text-neutral-400">{p.subtitle}</p>
                          <p className="text-xs font-medium text-neutral-200">
                            {formatPrice(p.priceCents)}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
