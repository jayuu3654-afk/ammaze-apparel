import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const PRODUCTS = [
  {
    slug: "ammaze-core-oversized-tee-obsidian",
    name: "AMMAZE Core Tee",
    subtitle: "Heavyweight 320 GSM boxy silhouette. Obsidian Matte.",
    category: "TEES",
    priceCents: 6800,
    description:
      "Cut from single-origin combed organic cotton knit at 320 GSM for architectural drape. Finished with a zero-twist ribbed collar that holds its line wash after wash.",
    fabric: "100% Combed Organic Cotton, Enzyme Washed",
    weight: "320 GSM",
    fit: "Oversized Boxy",
    images: JSON.stringify(["/products/tee-obsidian.jpg", "/products/tee-olive.jpg"]),
    featured: true,
    badge: "Flagship",
    colors: [
      { name: "Obsidian Black", hex: "#141416" },
      { name: "Field Olive", hex: "#5a6337" },
    ],
  },
  {
    slug: "ammaze-core-oversized-tee-olive",
    name: "AMMAZE Core Tee — Olive",
    subtitle: "Garment-dyed mineral olive with brushed matte handfeel.",
    category: "TEES",
    priceCents: 7200,
    description:
      "Engineered from the exact same single-piece block pattern as our Obsidian flagship, individually garment-dyed in muted olive for quiet depth under natural light.",
    fabric: "100% Combed Organic Cotton, Pigment Dyed",
    weight: "320 GSM",
    fit: "Oversized Boxy",
    images: JSON.stringify(["/products/tee-olive.jpg", "/products/tee-obsidian.jpg"]),
    featured: true,
    badge: "New",
    colors: [
      { name: "Field Olive", hex: "#5a6337" },
      { name: "Obsidian Black", hex: "#141416" },
    ],
  },
  {
    slug: "ammaze-atelier-hoodie-charcoal",
    name: "Atelier Loopback Hoodie",
    subtitle: "520 GSM French terry with custom braided cord system.",
    category: "HOODIES",
    priceCents: 14800,
    description:
      "Built around a double-lined architectural hood and high-tensile woven drawcords inspired by climbing hardware. Unbrushed interior loopback breathes across seasons.",
    fabric: "100% Heavyweight Loopback French Terry",
    weight: "520 GSM",
    fit: "Relaxed Drop-Shoulder",
    images: JSON.stringify(["/products/hoodie-charcoal.jpg"]),
    featured: true,
    badge: "Limited",
    colors: [
      { name: "Charcoal", hex: "#383a3e" },
      { name: "Obsidian Black", hex: "#141416" },
    ],
  },
  {
    slug: "ammaze-monolith-shell-jacket",
    name: "Monolith 3L Shell",
    subtitle: "Micro-taped seams. Matte waterproof membrane.",
    category: "JACKETS",
    priceCents: 28500,
    description:
      "Precision laser-cut from a 3-layer breathable waterproof laminate. Zero external branding, AquaGuard concealed zips, and articulated elbows for silent movement.",
    fabric: "3-Layer Japanese Recycled Nylon Laminate",
    weight: "195 GSM / 20,000mm HH",
    fit: "Structured Regular",
    images: JSON.stringify(["/products/jacket-shell.jpg"]),
    featured: true,
    badge: "Series 02",
    colors: [
      { name: "Dark Olive", hex: "#3b4229" },
      { name: "Slate Black", hex: "#1c1d1f" },
    ],
  },
  {
    slug: "ammaze-studio-tee-pack",
    name: "Studio Essentials Two-Pack",
    subtitle: "Obsidian & Field Olive heavyweight tees paired together.",
    category: "TEES",
    priceCents: 12400,
    description:
      "Two foundational colorways of our flagship 320 GSM Core Tee. Pre-shrunk, enzyme-washed, and cut with a dropped shoulder line for everyday layering.",
    fabric: "100% Combed Organic Cotton",
    weight: "320 GSM",
    fit: "Oversized Boxy",
    images: JSON.stringify(["/products/tee-obsidian.jpg", "/products/tee-olive.jpg"]),
    featured: false,
    badge: "Value",
    colors: [{ name: "Obsidian + Olive", hex: "#2d3124" }],
  },
  {
    slug: "ammaze-heavy-pullover-edition",
    name: "Discipline Heavy Pullover",
    subtitle: "Structured charcoal fleece built for cooler mornings.",
    category: "HOODIES",
    priceCents: 16200,
    description:
      "Reinforced coverstitch seams, custom matte gunmetal eyelets, and a structured kangaroo pocket keep this silhouette crisp through years of daily wear.",
    fabric: "100% Organic Cotton French Terry",
    weight: "560 GSM",
    fit: "Boxy Relaxed",
    images: JSON.stringify(["/products/hoodie-charcoal.jpg"]),
    featured: false,
    badge: null,
    colors: [{ name: "Graphite", hex: "#43454a" }],
  },
];

const SIZES = ["XS", "S", "M", "L", "XL"];

async function main() {
  console.log("Seeding AMMAZE database...");

  const adminHash = await bcrypt.hash("admin1234", 10);
  await prisma.user.upsert({
    where: { email: "admin@ammaze.studio" },
    update: {},
    create: {
      name: "AMMAZE Admin",
      email: "admin@ammaze.studio",
      passwordHash: adminHash,
      role: "ADMIN",
    },
  });

  const userHash = await bcrypt.hash("customer1234", 10);
  await prisma.user.upsert({
    where: { email: "member@ammaze.studio" },
    update: {},
    create: {
      name: "Demo Member",
      email: "member@ammaze.studio",
      passwordHash: userHash,
      role: "CUSTOMER",
    },
  });

  for (const p of PRODUCTS) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        subtitle: p.subtitle,
        category: p.category,
        priceCents: p.priceCents,
        description: p.description,
        fabric: p.fabric,
        weight: p.weight,
        fit: p.fit,
        images: p.images,
        featured: p.featured,
        badge: p.badge,
      },
      create: {
        slug: p.slug,
        name: p.name,
        subtitle: p.subtitle,
        category: p.category,
        priceCents: p.priceCents,
        description: p.description,
        fabric: p.fabric,
        weight: p.weight,
        fit: p.fit,
        images: p.images,
        featured: p.featured,
        badge: p.badge,
      },
    });

    for (const c of p.colors) {
      for (const size of SIZES) {
        const sku = `${p.slug.slice(0, 12).toUpperCase()}-${c.name
          .replace(/\s+/g, "")
          .slice(0, 4)
          .toUpperCase()}-${size}`;
        await prisma.productVariant.upsert({
          where: { sku },
          update: {},
          create: {
            productId: product.id,
            color: c.name,
            colorHex: c.hex,
            size,
            stock: size === "M" || size === "L" ? 24 : 14,
            sku,
          },
        });
      }
    }
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
