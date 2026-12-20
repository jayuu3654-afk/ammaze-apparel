import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCartSessionId, getOrCreateCartSessionId } from "@/lib/auth";

export async function GET() {
  const sessionId = await getCartSessionId();
  if (!sessionId) {
    return NextResponse.json({ items: [], subtotalCents: 0 });
  }

  const items = await prisma.cartItem.findMany({
    where: { sessionId },
    include: {
      variant: {
        include: { product: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const subtotalCents = items.reduce(
    (sum, item) => sum + item.quantity * item.variant.product.priceCents,
    0
  );

  return NextResponse.json({ items, subtotalCents });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const variantId = String(body.variantId || "");
    const quantity = Math.max(1, Math.min(10, Number(body.quantity) || 1));

    const variant = await prisma.productVariant.findUnique({ where: { id: variantId } });
    if (!variant) {
      return NextResponse.json({ error: "Variant not found" }, { status: 404 });
    }

    const sessionId = await getOrCreateCartSessionId();

    const item = await prisma.cartItem.upsert({
      where: { sessionId_variantId: { sessionId, variantId } },
      update: { quantity: { increment: quantity } },
      create: { sessionId, variantId, quantity },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const sessionId = await getCartSessionId();
  if (!sessionId) return NextResponse.json({ error: "No cart" }, { status: 404 });

  const body = await req.json();
  const itemId = String(body.itemId || "");
  const quantity = Number(body.quantity);

  if (!Number.isFinite(quantity) || quantity < 1) {
    await prisma.cartItem.deleteMany({ where: { id: itemId, sessionId } });
    return NextResponse.json({ deleted: true });
  }

  await prisma.cartItem.updateMany({
    where: { id: itemId, sessionId },
    data: { quantity: Math.min(10, Math.floor(quantity)) },
  });

  return NextResponse.json({ updated: true });
}

export async function DELETE(req: NextRequest) {
  const sessionId = await getCartSessionId();
  if (!sessionId) return NextResponse.json({ ok: true });

  const { searchParams } = new URL(req.url);
  const itemId = searchParams.get("itemId");

  if (itemId) {
    await prisma.cartItem.deleteMany({ where: { id: itemId, sessionId } });
  } else {
    await prisma.cartItem.deleteMany({ where: { sessionId } });
  }

  return NextResponse.json({ ok: true });
}
