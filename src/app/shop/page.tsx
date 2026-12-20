import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const CATEGORIES = ["ALL", "TEES", "HOODIES", "JACKETS"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string; q?: string }>;
}) {
  const { category = "ALL", sort = "newest", q = "" } = await searchParams;
  const activeCat = category.toUpperCase();

  const where: Record<string, unknown> = {};
  if (activeCat !== "ALL") where.category = activeCat;
  if (q.trim()) {
    where.OR = [
      { name: { contains: q.trim() } },
      { subtitle: { contains: q.trim() } },
    ];
  }

  const orderBy =
    sort === "price-asc"
      ? { priceCents: "asc" as const }
      : sort === "price-desc"
      ? { priceCents: "desc" as const }
      : { createdAt: "desc" as const };

  const products = await prisma.product.findMany({ where, orderBy });

  return (
    <div className="min-h-screen bg-white pt-24 pb-24 text-neutral-950">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="border-b border-neutral-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-400">
            AMMAZE Store
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            All Essentials
          </h1>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = activeCat === cat;
                return (
                  <Link
                    key={cat}
                    href={cat === "ALL" ? "/shop" : `/shop?category=${cat}`}
                    className={`rounded-full px-5 py-2 text-xs font-medium tracking-wide transition ${
                      isActive
                        ? "bg-black text-white"
                        : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                    }`}
                  >
                    {cat === "ALL" ? "All Pieces" : cat}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="text-neutral-400">{products.length} items</span>
              <Link
                href={`/shop?category=${activeCat}&sort=price-asc`}
                className={`rounded-full px-3 py-1.5 ${
                  sort === "price-asc" ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-700"
                }`}
              >
                Price ↑
              </Link>
              <Link
                href={`/shop?category=${activeCat}&sort=price-desc`}
                className={`rounded-full px-3 py-1.5 ${
                  sort === "price-desc" ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-700"
                }`}
              >
                Price ↓
              </Link>
            </div>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-lg text-neutral-500">No garments match this filter.</p>
            <Link
              href="/shop"
              className="mt-4 inline-block rounded-full bg-black px-6 py-2.5 text-xs font-medium text-white"
            >
              Reset Filters
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
