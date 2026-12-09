"use client";

import { LinesReveal, Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/**
 * Large pull-quote / statement block used between content sections.
 * The label sits inline above the statement so the block fills its width
 * instead of leaving an empty column beside the copy.
 */
export function SplitStatement({
  label,
  lines,
  text,
  footnote,
  className,
}: {
  label: string;
  lines: string[];
  text?: string;
  footnote?: string;
  className?: string;
}) {
  return (
    <section className={cn("border-t border-white/[0.08] py-section", className)}>
      <div className="shell">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 shrink-0 bg-lime" aria-hidden />
          <span className="eyebrow">{label}</span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <LinesReveal
            as="h2"
            lines={lines}
            className="display text-display-md text-bone"
          />

          {(text || footnote) && (
            <div className="lg:pt-2">
              {text && (
                <Reveal delay={0.12}>
                  <p className="text-[1.02rem] leading-relaxed text-bone-dim/70">{text}</p>
                </Reveal>
              )}
              {footnote && (
                <Reveal delay={0.18}>
                  <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                    {footnote}
                  </p>
                </Reveal>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
