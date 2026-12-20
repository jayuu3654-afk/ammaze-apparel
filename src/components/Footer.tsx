import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-[#0a0a0b] text-neutral-400">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-sm font-semibold tracking-[0.3em] text-white">AMMAZE</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Discipline, focus, evolve. Heavyweight everyday uniforms engineered with
              single-piece pattern architecture and zero visual noise.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white">
              Collection
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/shop" className="hover:text-white">Shop All</Link></li>
              <li><Link href="/shop?category=TEES" className="hover:text-white">Core Tees</Link></li>
              <li><Link href="/shop?category=HOODIES" className="hover:text-white">Loopback Hoodies</Link></li>
              <li><Link href="/shop?category=JACKETS" className="hover:text-white">3L Outerwear</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white">
              Studio
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/account" className="hover:text-white">Member Account</Link></li>
              <li><Link href="/cart" className="hover:text-white">Shopping Bag</Link></li>
              <li><Link href="/admin" className="hover:text-white">Admin Console</Link></li>
              <li>
                <a href="mailto:jayuu3654@gmail.com" className="hover:text-white">
                  jayuu3654@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-neutral-800/80 pt-8 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AMMAZE Apparel. All rights reserved.</p>
          <p>
            Want a custom Apple-style store like this?{" "}
            <a
              href="mailto:jayuu3654@gmail.com"
              className="text-neutral-300 underline underline-offset-4 hover:text-white"
            >
              jayuu3654@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
