import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function ComparePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
    include: { variants: true },
  });

  const rows = [
    { label: "Category", get: (p: (typeof products)[number]) => p.category },
    { label: "Price", get: (p: (typeof products)[number]) => formatPrice(p.priceCents) },
    { label: "Fabric", get: (p: (typeof products)[number]) => p.fabric },
    { label: "Weight / GSM", get: (p: (typeof products)[number]) => p.weight },
    { label: "Fit", get: (p: (typeof products)[number]) => p.fit },
    {
      label: "Colors",
      get: (p: (typeof products)[number]) =>
        Array.from(new Set(p.variants.map((v) => v.color))).join(", ") || "—",
    },
    {
      label: "Sizes",
      get: (p: (typeof products)[number]) =>
        Array.from(new Set(p.variants.map((v) => v.size))).join(" · ") || "—",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050506] px-4 pb-24 pt-24 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
          Compare
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Which AMMAZE piece is right for you?
        </h1>
        <p className="mt-3 max-w-xl text-sm text-neutral-400">
          Side-by-side breakdown of fabric density, cut, and available sizes across the collection.
        </p>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="w-44 py-4 pr-4 text-xs font-semibold uppercase tracking-widest text-neutral-500">
                  Spec
                </th>
                {products.map((p) => {
                  const imgs: string[] = JSON.parse(p.images || "[]");
                  return (
                    <th key={p.id} className="px-4 py-4 align-bottom">
                      <Link href={`/products/${p.slug}`} className="group block">
                        <div className="mb-3 aspect-[4/5] w-40 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">
                          {imgs[0] && (
                            <img
                              src={imgs[0]}
                              alt={p.name}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          )}
                        </div>
                        <p className="text-base font-semibold text-white group-hover:underline">
                          {p.name}
                        </p>
                        <p className="text-xs font-normal text-neutral-400">{p.subtitle}</p>
                      </Link>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-white/10">
                  <td className="py-5 pr-4 text-xs font-semibold uppercase tracking-widest text-neutral-400">
                    {row.label}
                  </td>
                  {products.map((p) => (
                    <td key={p.id} className="px-4 py-5 text-sm text-neutral-200">
                      {row.get(p)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="py-6 pr-4" />
                {products.map((p) => (
                  <td key={p.id} className="px-4 py-6">
                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-block rounded-full bg-white px-5 py-2 text-xs font-medium text-black transition hover:bg-neutral-200"
                    >
                      View Piece
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
