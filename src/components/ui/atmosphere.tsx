"use client";

import { useReducedMotion } from "framer-motion";

/**
 * Atmospheric hero backdrop: technical grid, drifting lime aurora,
 * and a slow scanning line. Pure CSS/SVG — no canvas, no heavy JS loop.
 */
export function Atmosphere({
  className = "",
  grid = true,
  scan = true,
}: {
  className?: string;
  grid?: boolean;
  scan?: boolean;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      {grid && (
        <div className="absolute inset-0 bg-grid-fine opacity-[0.55] mask-fade-b" />
      )}

      {/* Aurora glow */}
      <div className="absolute -left-1/4 top-[-30%] h-[38rem] w-[38rem] animate-drift rounded-full bg-[radial-gradient(circle_at_center,rgba(201,250,69,0.16),transparent_65%)] blur-3xl md:h-[52rem] md:w-[52rem]" />
      <div className="absolute -right-1/4 bottom-[-40%] h-[34rem] w-[34rem] animate-drift rounded-full bg-[radial-gradient(circle_at_center,rgba(201,250,69,0.09),transparent_70%)] blur-3xl [animation-delay:-8s] md:h-[48rem] md:w-[48rem]" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,6,8,0.9)_100%)]" />

      {scan && (
        <div className="absolute inset-x-0 top-0 h-px animate-scan bg-gradient-to-r from-transparent via-lime/25 to-transparent" />
      )}
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const row = [...items, ...items];

  return (
    <div className="relative flex overflow-hidden border-y border-white/[0.08] py-5">
      <div
        className={`flex min-w-full shrink-0 items-center gap-10 whitespace-nowrap pr-10 ${
          reduce ? "" : "animate-marquee"
        }`}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-[0.8rem] uppercase tracking-[0.22em] text-muted">
              {item}
            </span>
            <span className="h-1 w-1 shrink-0 rotate-45 bg-lime/60" aria-hidden />
          </span>
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
