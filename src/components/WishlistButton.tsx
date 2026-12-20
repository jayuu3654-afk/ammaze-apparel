"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

export default function WishlistButton({ productId }: { productId: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/wishlist", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { ids: [] }))
      .then((d) => setSaved((d.ids || []).includes(productId)))
      .catch(() => {});
  }, [productId]);

  const toggle = async () => {
    const res = await fetch("/api/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    if (res.ok) {
      const data = await res.json();
      setSaved(Boolean(data.saved));
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
        saved
          ? "border-black bg-black text-white"
          : "border-neutral-300 text-neutral-700 hover:border-black hover:text-black"
      }`}
    >
      <Heart className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
      {saved ? "Saved" : "Save"}
    </button>
  );
}
