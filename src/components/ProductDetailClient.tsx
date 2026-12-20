"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/format";

interface Variant {
  id: string;
  color: string;
  colorHex: string;
  size: string;
  stock: number;
  sku: string;
}

interface ProductDetailProps {
  product: {
    id: string;
    name: string;
    subtitle: string;
    category: string;
    priceCents: number;
    description: string;
    fabric: string;
    weight: string;
    fit: string;
    badge: string | null;
    images: string[];
    variants: Variant[];
  };
}

export default function ProductDetailClient({ product }: ProductDetailProps) {
  const router = useRouter();
  const colors = useMemo(() => {
    const map = new Map<string, string>();
    for (const v of product.variants) map.set(v.color, v.colorHex);
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [product.variants]);

  const [selectedColor, setSelectedColor] = useState(colors[0]?.name || "");
  const sizesForColor = useMemo(
    () => product.variants.filter((v) => v.color === selectedColor),
    [product.variants, selectedColor]
  );
  const [selectedSize, setSelectedSize] = useState(sizesForColor[2]?.size || sizesForColor[0]?.size || "M");
  const [activeImg, setActiveImg] = useState(0);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const activeVariant = sizesForColor.find((v) => v.size === selectedSize) || sizesForColor[0];

  const handleAdd = async () => {
    if (!activeVariant || activeVariant.stock <= 0) return;
    setAdding(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variantId: activeVariant.id, quantity: 1 }),
      });
      if (res.ok) {
        setAdded(true);
        window.dispatchEvent(new Event("ammaze-cart-updated"));
        setTimeout(() => setAdded(false), 2000);
      }
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      {/* Gallery */}
      <div className="lg:col-span-7">
        <div className="overflow-hidden rounded-3xl bg-[#f5f5f7]">
          <img
            src={product.images[activeImg] || product.images[0]}
            alt={product.name}
            className="aspect-[4/5] w-full object-cover object-center"
          />
        </div>
        {product.images.length > 1 && (
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`overflow-hidden rounded-2xl border-2 transition ${
                  activeImg === i ? "border-black" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="h-20 w-16 object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Purchase Panel */}
      <div className="lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
          {product.category} {product.badge ? `· ${product.badge}` : ""}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
          {product.name}
        </h1>
        <p className="mt-2 text-base text-neutral-500">{product.subtitle}</p>
        <p className="mt-5 text-2xl font-semibold text-neutral-950">
          {formatPrice(product.priceCents)}
        </p>

        {/* Color Selector */}
        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Color — <span className="text-neutral-950">{selectedColor}</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            {colors.map((c) => (
              <button
                key={c.name}
                onClick={() => setSelectedColor(c.name)}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                  selectedColor === c.name
                    ? "border-black bg-neutral-950 text-white"
                    : "border-neutral-300 text-neutral-800 hover:border-neutral-900"
                }`}
              >
                <span
                  style={{ backgroundColor: c.hex }}
                  className="h-3.5 w-3.5 rounded-full border border-black/20"
                />
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Size Selector */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Size — <span className="text-neutral-950">{selectedSize}</span>
            </p>
            {activeVariant && (
              <span className="text-xs text-neutral-500">
                {activeVariant.stock > 0 ? `${activeVariant.stock} in stock` : "Out of stock"}
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {sizesForColor.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedSize(v.size)}
                disabled={v.stock <= 0}
                className={`rounded-xl border py-3 text-sm font-medium transition ${
                  selectedSize === v.size
                    ? "border-black bg-black text-white"
                    : "border-neutral-200 text-neutral-900 hover:border-neutral-900"
                } disabled:opacity-30`}
              >
                {v.size}
              </button>
            ))}
          </div>
        </div>

        {/* Add to Bag */}
        <div className="mt-8 flex flex-col gap-3">
          <button
            onClick={handleAdd}
            disabled={adding || !activeVariant || activeVariant.stock <= 0}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-black py-4 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-40"
          >
            {added ? (
              <>
                <Check className="h-4 w-4" /> Added to Bag
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                {adding ? "Adding..." : `Add to Bag — ${formatPrice(product.priceCents)}`}
              </>
            )}
          </button>
          <button
            onClick={async () => {
              await handleAdd();
              router.push("/cart");
            }}
            className="w-full rounded-full border border-neutral-300 py-3.5 text-sm font-medium text-neutral-900 transition hover:border-black"
          >
            Buy Now
          </button>
        </div>

        {/* Description & Specs */}
        <p className="mt-8 text-sm leading-relaxed text-neutral-600">
          {product.description}
        </p>

        <dl className="mt-8 space-y-3 border-t border-neutral-200 pt-6 text-sm">
          <div className="flex justify-between">
            <dt className="text-neutral-500">Fabric</dt>
            <dd className="text-right font-medium text-neutral-950">{product.fabric}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-neutral-500">Weight</dt>
            <dd className="font-medium text-neutral-950">{product.weight}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-neutral-500">Fit</dt>
            <dd className="font-medium text-neutral-950">{product.fit}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
