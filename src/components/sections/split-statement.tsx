"use client";

import { LinesReveal, Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";

/** Large pull-quote / statement block used between content sections. */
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
        <div className="grid gap-10 lg:grid-cols-[0.32fr_1fr] lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
              <span className="eyebrow">{label}</span>
            </div>
          </Reveal>

          <div>
            <LinesReveal
              as="h2"
              lines={lines}
              className="display text-display-md text-bone"
            />
            {text && (
              <Reveal delay={0.12}>
                <p className="mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-bone-dim/70">
                  {text}
                </p>
              </Reveal>
            )}
            {footnote && (
              <Reveal delay={0.18}>
                <p className="mt-5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                  {footnote}
                </p>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
