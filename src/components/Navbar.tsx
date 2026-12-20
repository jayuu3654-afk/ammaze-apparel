"use client";

import Link from "next/link";
import { ShoppingBag, User, Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [bagCount, setBagCount] = useState(0);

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

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          className="text-sm font-semibold tracking-[0.28em] text-white transition hover:opacity-80"
        >
          AMMAZE
        </Link>

        <nav className="hidden items-center gap-8 text-xs font-medium tracking-wide text-white/75 md:flex">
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
          <Link href="/#craft" className="transition hover:text-white">
            Craft
          </Link>
        </nav>

        <div className="flex items-center gap-5 text-white/80">
          <Link href="/shop" aria-label="Search" className="transition hover:text-white">
            <Search className="h-4 w-4" />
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
  );
}
