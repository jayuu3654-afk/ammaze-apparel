import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { parseImages } from "@/lib/format";
import ProductDetailClient from "@/components/ProductDetailClient";
import SizeGuideModal from "@/components/SizeGuideModal";
import WishlistButton from "@/components/WishlistButton";
import ReviewsSection from "@/components/ReviewsSection";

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
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/shop"
            className="inline-block text-xs font-medium text-neutral-500 hover:text-black"
          >
            ← Back to Shop
          </Link>
          <div className="flex items-center gap-4">
            <SizeGuideModal />
            <WishlistButton productId={product.id} />
          </div>
        </div>
        <ProductDetailClient
          product={{
            ...product,
            images: parseImages(product.images),
          }}
        />
        <div className="mt-20 rounded-3xl bg-[#050506] px-6 pb-12 sm:px-10">
          <ReviewsSection productId={product.id} />
        </div>
      </div>
    </div>
  );
}
