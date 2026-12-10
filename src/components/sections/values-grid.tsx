"use client";

import { servicesCopy } from "@/content/services";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import type { Locale } from "@/i18n/config";

export function ValuesGrid({
  locale,
  columns = 3,
}: {
  locale: Locale;
  columns?: 2 | 3;
}) {
  const values = servicesCopy[locale].values;

  return (
    /*
      The grid lives ON the Stagger (a real box) so its IntersectionObserver
      can fire. A `display: contents` wrapper has no layout box and
      `whileInView` would never trigger, leaving the cells at opacity 0.
    */
    <Stagger
      className={cn(
        "grid border-t border-white/[0.08] md:grid-cols-2",
        columns === 3 ? "lg:grid-cols-3" : "",
      )}
      stagger={0.07}
    >
      {values.map((v, i) => (
        <StaggerItem key={v.title}>
            <div
              className={cn(
                "group relative h-full border-b border-white/[0.08] px-0 py-8 transition-colors md:border-r md:px-7 md:py-9 md:first:pl-0",
                columns === 2 && "md:[&:nth-child(2n)]:border-r-0",
              )}
            >
              <span className="font-mono text-[0.6rem] tracking-[0.2em] text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-[1.15rem] uppercase leading-tight tracking-[-0.01em] text-bone transition-colors group-hover:text-lime">
                {v.title}
              </h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-bone-dim/60">{v.text}</p>
              <span
                className="absolute bottom-0 left-0 h-px w-0 bg-lime transition-all duration-700 ease-editorial group-hover:w-full"
                aria-hidden
              />
            </div>
          </StaggerItem>
      ))}
    </Stagger>
  );
}
