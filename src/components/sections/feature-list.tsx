"use client";

import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

export type Feature = {
  title: string;
  text: string;
  detail?: string[];
};

export function FeatureList({
  items,
  columns = 2,
  numbered = true,
}: {
  items: Feature[];
  columns?: 2 | 3;
  numbered?: boolean;
}) {
  return (
    <Stagger
      className={cn(
        "grid border-t border-white/[0.08]",
        columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
      )}
      stagger={0.06}
    >
      {items.map((item, i) => (
        <StaggerItem key={item.title} className="h-full">
          <div
            className={cn(
              "group relative flex h-full flex-col border-b border-white/[0.08] py-8 transition-colors md:pr-8",
              columns === 2
                ? "md:[&:nth-child(2n)]:border-r-0"
                : "md:border-r lg:[&:nth-child(3n)]:border-r-0",
              columns === 2
                ? i % 2 === 0
                  ? "md:pr-10"
                  : "md:pl-10"
                : "md:pr-8",
            )}
          >
            <div className="flex items-baseline gap-3">
              {numbered && (
                <span className="font-mono text-[0.58rem] tracking-[0.2em] text-lime/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
              <h3 className="font-display text-[1.12rem] uppercase leading-snug tracking-[-0.005em] text-bone transition-colors group-hover:text-lime">
                {item.title}
              </h3>
            </div>
            <p className="mt-3 max-w-md text-[0.92rem] leading-relaxed text-bone-dim/60">
              {item.text}
            </p>
            {item.detail && (
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5">
                {item.detail.map((d) => (
                  <li
                    key={d}
                    className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted"
                  >
                    <span className="mr-1.5 text-lime/60">—</span>
                    {d}
                  </li>
                ))}
              </ul>
            )}
            <span
              className="absolute bottom-0 left-0 h-px w-0 bg-lime/60 transition-all duration-700 ease-editorial group-hover:w-full"
              aria-hidden
            />
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
