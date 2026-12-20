import Link from "next/link";
import { formatPrice, parseImages } from "@/lib/format";

export interface ProductCardData {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  priceCents: number;
  images: string;
  badge: string | null;
  weight: string;
}

export default function ProductCard({ product }: { product: ProductCardData }) {
  const images = parseImages(product.images);
  const cover = images[0] || "/products/tee-obsidian.jpg";

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-[#f5f5f7] transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f5f5f7]">
        {product.badge && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-black px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
            {product.badge}
          </span>
        )}
        <img
          src={cover}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between bg-white p-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
            {product.category} · {product.weight}
          </p>
          <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-neutral-950">
            {product.name}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-500">
            {product.subtitle}
          </p>
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-base font-semibold text-neutral-950">
            {formatPrice(product.priceCents)}
          </span>
          <span className="text-xs font-medium text-neutral-900 underline-offset-4 group-hover:underline">
            Explore →
          </span>
        </div>
      </div>
    </Link>
  );
}
