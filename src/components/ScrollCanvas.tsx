"use client";

import { useEffect, useRef, useState } from "react";

export interface ScrollBeat {
  start: number; // 0..1
  end: number;   // 0..1
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

export interface ScrollHotspot {
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  label: string;
  detail: string;
  minProgress?: number;
  maxProgress?: number;
}

interface ScrollCanvasProps {
  folder: string; // e.g. "/frames/hero"
  frameCount: number;
  bgColor: string;
  textColor?: "light" | "dark";
  heightVh?: number;
  smoothing?: number; // 0.03 (very silky) .. 0.2 (snappy)
  maxSpeedPerSec?: number; // caps how fast video can scrub even on fast mouse flicks
  beats: ScrollBeat[];
  hotspots?: ScrollHotspot[];
  sectionId?: string;
}

export default function ScrollCanvas({
  folder,
  frameCount,
  bgColor,
  textColor = "light",
  heightVh = 550,
  smoothing = 0.06,
  maxSpeedPerSec = 0.14,
  beats,
  hotspots = [],
  sectionId,
}: ScrollCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const getFrameSrc = (index: number) => {
    const padded = String(index + 1).padStart(3, "0");
    return `${folder}/frame_${padded}.webp`;
  };

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images = imagesRef.current;
    let img = images[index];
    if (!img) {
      for (let offset = 1; offset < 30; offset++) {
        if (images[index - offset]) {
          img = images[index - offset];
          break;
        }
        if (images[index + offset]) {
          img = images[index + offset];
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;
    let drawW = width;
    let drawH = height;
    let dx = 0;
    let dy = 0;

    if (imgRatio > canvasRatio) {
      drawH = height;
      drawW = height * imgRatio;
      dx = (width - drawW) / 2;
    } else {
      drawW = width;
      drawH = width / imgRatio;
      dy = (height - drawH) / 2;
    }

    ctx.drawImage(img, dx, dy, drawW, drawH);
  };

  useEffect(() => {
    const images: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);
    imagesRef.current = images;
    lastDrawnFrameRef.current = -1;

    // Load frame 1 immediately for instant first paint
    const first = new Image();
    first.src = getFrameSrc(0);
    first.onload = () => {
      images[0] = first;
      setReady(true);
      drawFrame(0);
    };

    // Preload ALL frames progressively so scrubbing has zero jumps
    let cancelled = false;
    const preloadBatch = (start: number) => {
      if (cancelled || start >= frameCount) return;
      const end = Math.min(frameCount, start + 12);
      for (let i = start; i < end; i++) {
        if (images[i]) continue;
        const img = new Image();
        img.src = getFrameSrc(i);
        img.onload = () => {
          if (!cancelled) images[i] = img;
        };
      }
      if (end < frameCount) {
        setTimeout(() => preloadBatch(end), 40);
      }
    };
    preloadBatch(1);

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [folder, frameCount]);

  useEffect(() => {
    const updateTarget = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      targetProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    let rafId = 0;
    let lastUiSync = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const delta = target - current;

      // Smooth lerp + strict max speed cap so fast mouse scrolling never zooms the video
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lerpStep = prefersReduced
        ? delta
        : delta * Math.min(1, smoothing * (dt * 60));
      const maxStep = prefersReduced ? Math.abs(delta) : maxSpeedPerSec * dt;
      const clampedStep =
        Math.abs(lerpStep) > maxStep ? Math.sign(lerpStep) * maxStep : lerpStep;

      const next = current + clampedStep;
      currentProgressRef.current = Math.abs(target - next) < 0.0002 ? target : next;

      const idx = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(currentProgressRef.current * (frameCount - 1)))
      );

      if (idx !== lastDrawnFrameRef.current) {
        drawFrame(idx);
        lastDrawnFrameRef.current = idx;
      }

      if (now - lastUiSync > 32) {
        setProgress(currentProgressRef.current);
        lastUiSync = now;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget);
    updateTarget();
    currentProgressRef.current = targetProgressRef.current;
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameCount, bgColor, smoothing, maxSpeedPerSec]);

  const isLightText = textColor === "light";

  return (
    <section
      id={sectionId}
      ref={containerRef}
      style={{ height: `${heightVh}vh`, backgroundColor: bgColor }}
      className="relative w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className={`h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />

        {/* Subtle gradient vignette for crisp typography */}
        <div
          className={`pointer-events-none absolute inset-0 ${
            isLightText
              ? "bg-gradient-to-b from-black/45 via-transparent to-black/60"
              : "bg-gradient-to-b from-white/20 via-transparent to-white/40"
          }`}
        />

        {/* Scroll-synchronized beats */}
        {beats.map((beat, idx) => {
          const mid = (beat.start + beat.end) / 2;
          const half = Math.max(0.05, (beat.end - beat.start) / 2);
          const dist = Math.abs(progress - mid) / half;
          const opacity = Math.max(0, Math.min(1, 1 - Math.pow(dist, 2.2)));
          const translateY = (progress - mid) * -28;

          const alignClass =
            beat.align === "left"
              ? "items-start text-left md:pl-20"
              : beat.align === "right"
              ? "items-end text-right md:pr-20"
              : "items-center text-center";

          return (
            <div
              key={idx}
              style={{
                opacity,
                transform: `translateY(${translateY}px)`,
              }}
              className={`pointer-events-none absolute inset-0 flex flex-col justify-center px-6 transition-none ${alignClass}`}
            >
              <div className="max-w-2xl">
                {beat.eyebrow && (
                  <p
                    className={`mb-3 text-xs font-semibold uppercase tracking-[0.28em] ${
                      isLightText ? "text-white/75" : "text-neutral-700"
                    }`}
                  >
                    {beat.eyebrow}
                  </p>
                )}
                <h2
                  className={`text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl ${
                    isLightText ? "text-white" : "text-neutral-950"
                  }`}
                >
                  {beat.title}
                </h2>
                {beat.subtitle && (
                  <p
                    className={`mt-4 text-base font-normal leading-relaxed sm:text-xl ${
                      isLightText ? "text-white/80" : "text-neutral-700"
                    }`}
                  >
                    {beat.subtitle}
                  </p>
                )}
              </div>
            </div>
          );
        })}

        {/* Interactive garment hotspots */}
        {hotspots.map((spot, idx) => {
          const minP = spot.minProgress ?? 0.1;
          const maxP = spot.maxProgress ?? 0.9;
          const visible = progress >= minP && progress <= maxP;
          const isOpen = activeHotspot === idx;

          if (!visible) return null;

          return (
            <div
              key={idx}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            >
              <button
                type="button"
                onClick={() => setActiveHotspot(isOpen ? null : idx)}
                aria-label={spot.label}
                className="group relative flex h-7 w-7 items-center justify-center rounded-full border border-white/60 bg-black/50 text-white backdrop-blur-md transition hover:scale-110 hover:bg-white hover:text-black"
              >
                <span className="h-2 w-2 rounded-full bg-current" />
                <span className="pointer-events-none absolute inset-0 animate-ping rounded-full border border-white/40" />
              </button>
              {isOpen && (
                <div className="mt-2 w-56 rounded-2xl border border-white/15 bg-black/85 p-3.5 text-left text-white shadow-2xl backdrop-blur-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">
                    {spot.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    {spot.detail}
                  </p>
                </div>
              )}
            </div>
          );
        })}

        {/* Minimal scroll progress bar */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 h-[2px] w-28 -translate-x-1/2 overflow-hidden rounded-full bg-white/20">
          <div
            style={{ width: `${Math.round(progress * 100)}%` }}
            className={`h-full ${isLightText ? "bg-white" : "bg-neutral-900"}`}
          />
        </div>
      </div>
    </section>
  );
}
