"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceDivision } from "@/content/services";
import { cn } from "@/lib/cn";
import { localePath, type Locale } from "@/i18n/config";
import { LinesReveal, Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

/** Big alternating editorial block — one per business division. */
export function DivisionBlock({
  division,
  index,
  locale,
}: {
  division: ServiceDivision;
  index: number;
  locale: Locale;
}) {
  const href = localePath(locale, division.page);
  const reversed = index % 2 === 1;
  const reduce = useReducedMotion();

  return (
    <article className="relative border-t border-white/[0.08] py-section first:border-t-0">
      <div className="shell">
        <div
          className={cn(
            "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
            reversed && "lg:[&>*:first-child]:order-2",
          )}
        >
          {/* Visual */}
          <Reveal className="relative" y={36}>
            <Link
              href={href}
              className="group relative block aspect-[4/3] overflow-hidden bg-ink-800 lg:aspect-[5/4]"
              aria-label={division.title}
            >
              <Image
                src={division.image}
                alt={division.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1.1s] ease-editorial group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />

              {/* Index badge */}
              <div className="absolute left-0 top-0 flex items-center gap-3 bg-ink-950/80 px-4 py-3 backdrop-blur-sm">
                <span className="font-mono text-[0.62rem] tracking-[0.2em] text-lime">
                  {division.index}
                </span>
                <span className="h-3 w-px bg-white/20" aria-hidden />
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-bone/60">
                  {division.kicker}
                </span>
              </div>

              {/* Deliverable chips */}
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-x-6 gap-y-2 p-5">
                {division.deliverables.map((d) => (
                  <span
                    key={d.label}
                    className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bone/70"
                  >
                    <span className="mr-2 text-lime">+</span>
                    {d.label}
                  </span>
                ))}
              </div>

              <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center border border-white/25 text-bone transition-all duration-500 ease-editorial group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </Reveal>

          {/* Copy */}
          <div className={cn(reversed && "lg:pr-6")}>
            <div className="mb-6 flex items-center gap-3">
              <span className="font-mono text-[0.62rem] tracking-[0.2em] text-lime">
                {division.index}
              </span>
              <span className="h-px w-10 bg-lime/40" aria-hidden />
              <span className="eyebrow">{division.kicker}</span>
            </div>

            <LinesReveal
              as="h3"
              lines={splitTitle(division.title)}
              className="display text-display-sm text-bone"
            />

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-bone-dim/70">
                {division.intro}
              </p>
            </Reveal>

            {/*
              Render every key service. An odd count would leave a hole in the
              2-column grid, so the last item spans both columns when needed.
            */}
            <Stagger className="mt-8 grid gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
              {division.keyServices.map((service, si) => (
                <StaggerItem
                  key={service}
                  className={
                    division.keyServices.length % 2 === 1 &&
                    si === division.keyServices.length - 1
                      ? "sm:col-span-2"
                      : undefined
                  }
                >
                  <span className="flex items-start gap-2.5 text-[0.86rem] leading-snug text-bone-dim/65">
                    <span
                      className="mt-[0.45rem] h-1 w-1 shrink-0 rotate-45 bg-lime/70"
                      aria-hidden
                    />
                    {service}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.15} className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href={href}
                className="group inline-flex items-center gap-3 font-display text-[0.74rem] uppercase tracking-[0.16em] text-bone transition-colors hover:text-lime"
              >
                <span className="relative">
                  {locale === "fr" ? "Découvrir l'expertise" : "Explore this expertise"}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-lime transition-transform duration-500 ease-editorial group-hover:origin-left group-hover:scale-x-100" />
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>

      {!reduce && (
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-lime/40"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        />
      )}
    </article>
  );
}

/** Splits a title into two balanced lines for the masked reveal. */
function splitTitle(title: string): string[] {
  const words = title.split(" ");
  if (words.length <= 2) return [title];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}
