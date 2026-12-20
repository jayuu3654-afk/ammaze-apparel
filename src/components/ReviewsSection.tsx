"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

interface Review {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
  createdAt: string;
}

export default function ReviewsSection({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [authorName, setAuthorName] = useState("");
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    const res = await fetch(`/api/reviews?productId=${encodeURIComponent(productId)}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      setReviews(data.reviews || []);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, authorName, rating, title, body }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit review");
        return;
      }
      setAuthorName("");
      setRating(5);
      setTitle("");
      setBody("");
      load();
    } finally {
      setSubmitting(false);
    }
  };

  const avg =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : null;

  return (
    <section className="mt-20 border-t border-white/10 pt-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
            Reviews
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Customer Impressions
          </h2>
        </div>
        {avg && (
          <div className="flex items-center gap-2 text-sm text-neutral-300">
            <Star className="h-4 w-4 fill-white text-white" />
            <span className="font-semibold text-white">{avg}</span>
            <span className="text-neutral-500">({reviews.length})</span>
          </div>
        )}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-5">
        {/* Form */}
        <form
          onSubmit={submit}
          className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.02] p-6 lg:col-span-2"
        >
          <h3 className="text-sm font-semibold uppercase tracking-widest text-neutral-300">
            Write a Review
          </h3>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <input
            type="text"
            required
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-white/40"
          />
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                aria-label={`Rate ${n} stars`}
                className="p-1"
              >
                <Star
                  className={`h-5 w-5 transition ${
                    n <= rating ? "fill-white text-white" : "text-neutral-600"
                  }`}
                />
              </button>
            ))}
          </div>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Headline"
            className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-white/40"
          />
          <textarea
            required
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Share how the weight, fit, and fabric feel..."
            className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-white/40"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-white py-2.5 text-sm font-medium text-black transition hover:bg-neutral-200 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Post Review"}
          </button>
        </form>

        {/* List */}
        <div className="space-y-4 lg:col-span-3">
          {reviews.length === 0 ? (
            <p className="rounded-3xl border border-white/10 bg-white/[0.02] p-8 text-sm text-neutral-400">
              No reviews yet. Be the first to share your experience.
            </p>
          ) : (
            reviews.map((r) => (
              <div
                key={r.id}
                className="rounded-3xl border border-white/10 bg-white/[0.02] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-white text-white" />
                    ))}
                  </div>
                  <span className="text-xs text-neutral-500">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-semibold text-white">{r.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">{r.body}</p>
                <p className="mt-3 text-xs text-neutral-500">
                  {r.authorName} {r.verified && "· Verified Owner"}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
