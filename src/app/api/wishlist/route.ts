import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import crypto from "crypto";

async function getSessionId() {
  const store = await cookies();
  let sid = store.get("ammaze_sid")?.value;
  if (!sid) {
    sid = crypto.randomBytes(16).toString("hex");
  }
  return sid;
}

export async function GET() {
  const sid = await getSessionId();
  const items = await prisma.wishlistItem.findMany({
    where: { sessionId: sid },
    orderBy: { createdAt: "desc" },
  });
  const productIds = items.map((i) => i.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    orderBy: { createdAt: "asc" },
  });
  return NextResponse.json({ items: products, ids: productIds });
}

export async function POST(req: NextRequest) {
  const { productId } = await req.json();
  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ error: "productId required" }, { status: 400 });
  }
  const sid = await getSessionId();
  const existing = await prisma.wishlistItem.findUnique({
    where: { sessionId_productId: { sessionId: sid, productId } },
  });

  if (existing) {
    await prisma.wishlistItem.delete({ where: { id: existing.id } });
  } else {
    await prisma.wishlistItem.create({ data: { sessionId: sid, productId } });
  }

  const all = await prisma.wishlistItem.findMany({ where: { sessionId: sid } });
  const res = NextResponse.json({
    saved: !existing,
    ids: all.map((i) => i.productId),
  });
  res.cookies.set("ammaze_sid", sid, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
