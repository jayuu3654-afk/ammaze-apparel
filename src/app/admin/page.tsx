import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return (
      <div className="min-h-screen bg-white pt-32 pb-24 text-center text-neutral-950">
        <h1 className="text-3xl font-semibold">Admin Access Required</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Sign in with <code>admin@ammaze.studio</code> on the account page.
        </p>
        <Link
          href="/account"
          className="mt-6 inline-block rounded-full bg-black px-7 py-3 text-sm font-medium text-white"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  const [products, orders] = await Promise.all([
    prisma.product.findMany({ include: { variants: true } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  const revenueCents = orders.reduce((sum, o) => sum + o.totalCents, 0);
  const totalStock = products.reduce(
    (sum, p) => sum + p.variants.reduce((vs, v) => vs + v.stock, 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#f5f5f7] pt-24 pb-24 text-neutral-950">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <h1 className="text-4xl font-semibold tracking-tight">Admin Console</h1>
        <p className="mt-1 text-sm text-neutral-500">Live inventory, products, and orders.</p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-3xl bg-white p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Revenue
            </p>
            <p className="mt-2 text-3xl font-semibold">{formatPrice(revenueCents)}</p>
          </div>
          <div className="rounded-3xl bg-white p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Orders
            </p>
            <p className="mt-2 text-3xl font-semibold">{orders.length}</p>
          </div>
          <div className="rounded-3xl bg-white p-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Units in Stock
            </p>
            <p className="mt-2 text-3xl font-semibold">{totalStock}</p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl bg-white p-8">
          <h2 className="text-xl font-semibold">Recent Orders</h2>
          {orders.length === 0 ? (
            <p className="mt-4 text-sm text-neutral-500">No orders yet.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-neutral-200 text-xs uppercase text-neutral-400">
                  <tr>
                    <th className="py-3">Order</th>
                    <th className="py-3">Customer</th>
                    <th className="py-3">Total</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-neutral-100">
                      <td className="py-3 font-medium">{o.orderNumber}</td>
                      <td className="py-3 text-neutral-600">{o.customerName}</td>
                      <td className="py-3 font-medium">{formatPrice(o.totalCents)}</td>
                      <td className="py-3">
                        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold">
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
