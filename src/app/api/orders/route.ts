import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCartSessionId, getCurrentUser } from "@/lib/auth";
import crypto from "crypto";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const where = user.role === "ADMIN" ? {} : { userId: user.userId };
  const orders = await prisma.order.findMany({
    where,
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}

export async function POST(req: NextRequest) {
  try {
    const sessionId = await getCartSessionId();
    if (!sessionId) {
      return NextResponse.json({ error: "Your bag is empty" }, { status: 400 });
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { sessionId },
      include: { variant: { include: { product: true } } },
    });

    if (cartItems.length === 0) {
      return NextResponse.json({ error: "Your bag is empty" }, { status: 400 });
    }

    const body = await req.json();
    const customerName = String(body.customerName || "").trim();
    const customerEmail = String(body.customerEmail || "").trim();
    const shippingAddress = String(body.shippingAddress || "").trim();
    const city = String(body.city || "").trim();
    const postalCode = String(body.postalCode || "").trim();
    const country = String(body.country || "India").trim();

    if (!customerName || !customerEmail || !shippingAddress || !city || !postalCode) {
      return NextResponse.json({ error: "Please fill all required shipping fields" }, { status: 400 });
    }

    const totalCents = cartItems.reduce(
      (sum, ci) => sum + ci.quantity * ci.variant.product.priceCents,
      0
    );

    const user = await getCurrentUser();
    const orderNumber = `AMZ-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          orderNumber,
          userId: user?.userId ?? null,
          customerName,
          customerEmail,
          shippingAddress,
          city,
          postalCode,
          country,
          status: "PAID",
          totalCents,
          items: {
            create: cartItems.map((ci) => ({
              productId: ci.variant.productId,
              productName: ci.variant.product.name,
              color: ci.variant.color,
              size: ci.variant.size,
              unitCents: ci.variant.product.priceCents,
              quantity: ci.quantity,
            })),
          },
        },
        include: { items: true },
      });

      for (const ci of cartItems) {
        await tx.productVariant.update({
          where: { id: ci.variantId },
          data: { stock: Math.max(0, ci.variant.stock - ci.quantity) },
        });
      }

      await tx.cartItem.deleteMany({ where: { sessionId } });
      return created;
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    console.error("Order error:", err);
    return NextResponse.json({ error: "Could not place order" }, { status: 500 });
  }
}
