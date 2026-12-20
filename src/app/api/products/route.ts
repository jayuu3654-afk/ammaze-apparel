import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const q = searchParams.get("q");
  const sort = searchParams.get("sort");

  const where: Record<string, unknown> = {};
  if (category && category !== "ALL") {
    where.category = category.toUpperCase();
  }
  if (q && q.trim()) {
    where.OR = [
      { name: { contains: q.trim() } },
      { subtitle: { contains: q.trim() } },
      { description: { contains: q.trim() } },
    ];
  }

  const orderBy =
    sort === "price-asc"
      ? { priceCents: "asc" as const }
      : sort === "price-desc"
      ? { priceCents: "desc" as const }
      : { createdAt: "desc" as const };

  const products = await prisma.product.findMany({
    where,
    include: { variants: true },
    orderBy,
  });

  return NextResponse.json({ products });
}
