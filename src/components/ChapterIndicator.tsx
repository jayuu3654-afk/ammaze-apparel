"use client";

import { useEffect, useState } from "react";

interface Chapter {
  id: string;
  label: string;
}

export default function ChapterIndicator({ chapters }: { chapters: Chapter[] }) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? "");

  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.45;
      let current = chapters[0]?.id ?? "";
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid) {
          current = ch.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [chapters]);

  return (
    <aside
      aria-label="Chapter Navigation"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      {chapters.map((ch) => {
        const isActive = ch.id === activeId;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            className="group flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.2em]"
          >
            <span
              className={`transition-all duration-300 ${
                isActive
                  ? "translate-x-0 text-white opacity-100"
                  : "translate-x-1 text-white/60 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {ch.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive ? "h-2.5 w-2.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.65)]" : "h-1.5 w-1.5 bg-white/35 group-hover:bg-white/80"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
