import Link from "next/link";
import ScrollCanvas from "@/components/ScrollCanvas";
import ChapterIndicator from "@/components/ChapterIndicator";
import ProductCard from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = await prisma.product.findMany({
    where: { featured: true },
    orderBy: { createdAt: "asc" },
    take: 4,
  });

  return (
    <div className="w-full">
      <ChapterIndicator
        chapters={[
          { id: "hero", label: "01 · Silhouette" },
          { id: "craft", label: "02 · Pattern" },
          { id: "materials", label: "03 · Weave" },
        ]}
      />

      {/* Chapter 1: Hero Dark Oversized T-Shirt Scroll-Scrub */}
      <ScrollCanvas
        sectionId="hero"
        folder="/frames/hero"
        frameCount={150}
        bgColor="#000000"
        textColor="light"
        heightVh={520}
        smoothing={0.07}
        maxSpeedPerSec={0.12}
        hotspots={[
          {
            x: 50,
            y: 34,
            label: "2×1 Ribbed Collar",
            detail: "Zero-twist high-density collar retains its flat structure after 100+ washes.",
            minProgress: 0.15,
            maxProgress: 0.85,
          },
          {
            x: 64,
            y: 58,
            label: "320 GSM Heavy Jersey",
            detail: "Single-origin combed organic cotton engineered for clean architectural drape.",
            minProgress: 0.25,
            maxProgress: 0.9,
          },
        ]}
        beats={[
          {
            start: 0.0,
            end: 0.34,
            eyebrow: "Series 02 · Drop 001",
            title: "AMMAZE.",
            subtitle: "Heavyweight 320 GSM uniforms. Discipline, focus, evolve.",
            align: "center",
          },
          {
            start: 0.36,
            end: 0.68,
            eyebrow: "Architectural Silhouette",
            title: "Engineered drape.",
            subtitle: "Combed single-origin organic cotton cut for silent structure.",
            align: "left",
          },
          {
            start: 0.7,
            end: 1.0,
            eyebrow: "Zero Compromise",
            title: "Built to outlast seasons.",
            subtitle: "Zero-twist ribbed collar. Enzyme-washed obsidian matte finish.",
            align: "center",
          },
        ]}
      />

      {/* Quick Editorial Action Strip */}
      <section className="border-b border-neutral-800 bg-[#050506] py-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
            The Uniform
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Quiet form. Relentless weight.
          </h2>
          <p className="mt-4 text-base text-neutral-400">
            Every piece is developed from a single block pattern—no unnecessary seams,
            no loud graphics, just calibrated fabric density.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition hover:bg-neutral-200"
            >
              Shop Collection
            </Link>
            <Link
              href="/#craft"
              className="rounded-full border border-white/25 px-7 py-3 text-sm font-medium text-white transition hover:border-white/60"
            >
              Explore Craft
            </Link>
          </div>
        </div>
      </section>

      {/* Chapter 2: Olive Technical Fabric & Single-Piece Pattern Craft */}
      <ScrollCanvas
        sectionId="craft"
        folder="/frames/fabric"
        frameCount={515}
        bgColor="#2b2d2f"
        textColor="light"
        heightVh={760}
        smoothing={0.05}
        maxSpeedPerSec={0.055}
        beats={[
          {
            start: 0.0,
            end: 0.35,
            eyebrow: "Pattern Architecture",
            title: "Single-piece precision.",
            subtitle: "Minimal seam stress for effortless, uninhibited movement.",
            align: "left",
          },
          {
            start: 0.38,
            end: 0.72,
            eyebrow: "Mineral Olive Dye",
            title: "Pigment dyed depth.",
            subtitle: "A matte technical sheet that ages naturally with every wear.",
            align: "right",
          },
          {
            start: 0.74,
            end: 1.0,
            eyebrow: "Laser Cut",
            title: "Calibrated to the millimeter.",
            subtitle: "Zero waste tension mapping across shoulder and torso.",
            align: "center",
          },
        ]}
      />

      {/* Chapter 3: Braided Cord & Micro-Weave Macro Detail */}
      <ScrollCanvas
        sectionId="materials"
        folder="/frames/weave"
        frameCount={265}
        bgColor="#dcdcdc"
        textColor="dark"
        heightVh={600}
        smoothing={0.06}
        maxSpeedPerSec={0.08}
        beats={[
          {
            start: 0.0,
            end: 0.45,
            eyebrow: "Material Engineering",
            title: "Every fiber accounted for.",
            subtitle: "High-tensile braided drawcords inspired by alpine hardware.",
            align: "left",
          },
          {
            start: 0.5,
            end: 1.0,
            eyebrow: "Tactile Finish",
            title: "Strength you can feel.",
            subtitle: "Locked weave geometry resists fraying, pilling, and deformation.",
            align: "right",
          },
        ]}
      />

      {/* Editorial Storytelling Gallery */}
      <section className="bg-[#050506] py-28 text-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mb-16 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
              Journal · Chapter 01–04
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
              Designed from the fiber up.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-400">
              Every seam, drawcord, and pigment batch is documented before a single garment leaves our atelier.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Story 1 */}
            <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0f]">
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src="/editorial/drape.jpg"
                  alt="Heavyweight 320 GSM cotton drape macro"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  01 · Cotton Architecture
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  320 GSM combed jersey.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Dense ring-spun fibers enzyme-washed for a dry, matte handfeel that holds a sharp shoulder silhouette wash after wash.
                </p>
              </div>
            </article>

            {/* Story 2 */}
            <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0f]">
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src="/editorial/lookbook.jpg"
                  alt="AMMAZE architectural studio lookbook"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  02 · The Uniform
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  Built for quiet presence.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Paired with wide tailored trousers or technical shells, our boxy proportions anchor any daily rotation without loud branding.
                </p>
              </div>
            </article>

            {/* Story 3 */}
            <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0f]">
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src="/editorial/atelier.jpg"
                  alt="AMMAZE atelier flatlay of olive swatches and hardware"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  03 · Atelier Hardware
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  Zero-compromise trims.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Custom matte gunmetal eyelets, mineral olive dye swatches, and high-tensile braided climbing drawcords selected for decades of wear.
                </p>
              </div>
            </article>

            {/* Story 4 */}
            <article className="group overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0f]">
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src="/editorial/detail.jpg"
                  alt="Waterproof taped seam and AquaGuard zipper macro"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  04 · Weather Shield
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  Micro-taped precision.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Every Monolith 3L shell seam is heat-sealed internally and paired with concealed matte AquaGuard zippers for silent storm defense.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Featured Product Grid (Light Apple-style Storefront) */}
      <section className="bg-white py-24 text-neutral-950">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-400">
                Collection 02
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
                Featured essentials.
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-medium text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
            >
              View all pieces →
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Specs Comparison Strip */}
      <section className="border-t border-neutral-200 bg-[#f5f5f7] py-20 text-neutral-950">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 sm:grid-cols-3 sm:px-8">
          <div className="rounded-3xl bg-white p-8">
            <p className="text-4xl font-semibold tracking-tight">320 GSM</p>
            <p className="mt-2 text-sm font-medium text-neutral-900">Core Tee Density</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Substantial combed organic cotton that holds a clean architectural line all day.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-8">
            <p className="text-4xl font-semibold tracking-tight">520 GSM</p>
            <p className="mt-2 text-sm font-medium text-neutral-900">Loopback French Terry</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Breathable unbrushed interior paired with custom braided high-tensile drawcords.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-8">
            <p className="text-4xl font-semibold tracking-tight">20,000 mm</p>
            <p className="mt-2 text-sm font-medium text-neutral-900">Hydrostatic Head</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              3-layer recycled Japanese laminate with micro-taped seams for silent weather protection.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
