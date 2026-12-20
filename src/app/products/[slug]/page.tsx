import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { parseImages } from "@/lib/format";
import ProductDetailClient from "@/components/ProductDetailClient";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { variants: true },
  });

  if (!product) notFound();

  return (
    <div className="min-h-screen bg-white pt-24 pb-24 text-neutral-950">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Link
          href="/shop"
          className="mb-8 inline-block text-xs font-medium text-neutral-500 hover:text-black"
        >
          ← Back to Shop
        </Link>
        <ProductDetailClient
          product={{
            ...product,
            images: parseImages(product.images),
          }}
        />
      </div>
    </div>
  );
}
