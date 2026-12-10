"use client";

import { Reveal } from "@/components/ui/reveal";

/** Technology / capability strip. Text-only by design — no logo dependencies. */
export function TechStrip({
  label,
  items,
}: {
  label: string;
  items: { name: string; note: string }[];
}) {
  return (
    <div>
      <Reveal>
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-muted">
          {label}
        </p>
      </Reveal>
      <div className="mt-6 grid grid-cols-2 gap-px bg-white/[0.08] sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.name} delay={i * 0.04} y={14}>
            <div className="group h-full bg-ink px-4 py-5 transition-colors hover:bg-ink-900">
              <span className="block font-display text-[0.86rem] uppercase tracking-[0.06em] text-bone/85 transition-colors group-hover:text-lime">
                {item.name}
              </span>
              <span className="mt-1.5 block text-[0.74rem] leading-snug text-muted">
                {item.note}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
