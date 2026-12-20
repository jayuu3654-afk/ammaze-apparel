"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

interface UserInfo {
  userId?: string;
  name: string;
  email: string;
  role: string;
}

interface OrderView {
  id: string;
  orderNumber: string;
  status: string;
  totalCents: number;
  createdAt: string;
}

export default function AccountPage() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [orders, setOrders] = useState<OrderView[]>([]);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const loadState = async () => {
    const res = await fetch("/api/auth/me", { cache: "no-store" });
    const data = await res.json();
    setUser(data.user);
    if (data.user) {
      const oRes = await fetch("/api/orders", { cache: "no-store" });
      if (oRes.ok) {
        const oData = await oRes.json();
        setOrders(oData.orders || []);
      }
    }
  };

  useEffect(() => {
    loadState();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Authentication failed");
      return;
    }
    loadState();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/me", { method: "POST" });
    setUser(null);
    setOrders([]);
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-24 text-neutral-950">
      <div className="mx-auto max-w-3xl px-6">
        {!user ? (
          <div className="mx-auto max-w-md rounded-3xl border border-neutral-200 bg-[#f5f5f7] p-8">
            <h1 className="text-3xl font-semibold tracking-tight">
              {mode === "login" ? "Sign In" : "Create Account"}
            </h1>
            <p className="mt-2 text-xs text-neutral-500">
              Demo admin: <code>admin@ammaze.studio</code> / <code>admin1234</code>
            </p>
            <form onSubmit={handleAuth} className="mt-6 space-y-4">
              {error && (
                <div className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
              )}
              {mode === "register" && (
                <input
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
                />
              )}
              <input
                required
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
              />
              <input
                required
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-black py-3.5 text-sm font-medium text-white"
              >
                {mode === "login" ? "Sign In" : "Register"}
              </button>
            </form>
            <button
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="mt-5 w-full text-center text-xs text-neutral-600 underline"
            >
              {mode === "login" ? "Need an account? Register" : "Already have an account? Sign In"}
            </button>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">{user.name}</h1>
                <p className="text-sm text-neutral-500">
                  {user.email} · {user.role}
                </p>
              </div>
              <div className="flex gap-3">
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white"
                  >
                    Admin Console
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="rounded-full border border-neutral-300 px-5 py-2.5 text-xs font-medium"
                >
                  Sign Out
                </button>
              </div>
            </div>

            <h2 className="mt-10 text-xl font-semibold">Order History</h2>
            {orders.length === 0 ? (
              <p className="mt-4 text-sm text-neutral-500">No orders placed yet.</p>
            ) : (
              <div className="mt-4 space-y-3">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="flex items-center justify-between rounded-2xl border border-neutral-200 p-5"
                  >
                    <div>
                      <p className="font-semibold">{o.orderNumber}</p>
                      <p className="text-xs text-neutral-500">
                        {new Date(o.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatPrice(o.totalCents)}</p>
                      <span className="inline-block rounded-full bg-neutral-100 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                        {o.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
