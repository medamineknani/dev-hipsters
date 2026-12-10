"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Atmosphere } from "@/components/ui/atmosphere";
import { Emblem, Wordmark } from "@/components/brand/logo";
import { HeroWords } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import { localeA11y, defaultLocale, type Locale } from "@/i18n/config";

const EASE = [0.22, 1, 0.36, 1] as const;

type PageHeroProps = {
  locale?: Locale;
  eyebrow: string;
  index?: string;
  title: string[];
  accent?: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  /**
   * Renders the brand lockup in the visual slot instead of a photograph —
   * used where a portrait would be misleading (the agency overview).
   */
  visual?: "image" | "brand";
  /** CSS object-position for the hero visual — keeps faces in frame. */
  imagePosition?: string;
  breadcrumb: { label: string; href?: string }[];
  meta?: { label: string; value: string }[];
  children?: React.ReactNode;
  compact?: boolean;
};

export function PageHero({
  locale = defaultLocale,
  eyebrow,
  index,
  title,
  accent,
  intro,
  image,
  imageAlt,
  visual = "image",
  imagePosition = "50% 50%",
  breadcrumb,
  meta,
  children,
  compact = false,
}: PageHeroProps) {
  const reduce = useReducedMotion();
  const hasVisual = Boolean(image) || visual === "brand";

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-ink pt-[6.5rem] md:pt-32",
        // A full-bleed hero without a visual column needs its own bottom rhythm
        hasVisual ? "pb-0" : compact ? "pb-14 md:pb-20" : "pb-section",
      )}
    >
      <Atmosphere grid={false} />

      <div className="shell relative">
        {/* Breadcrumb */}
        <nav aria-label={localeA11y[locale].breadcrumb}>
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
            {breadcrumb.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-2.5 w-2.5 opacity-40" aria-hidden />}
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-lime">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-bone/70">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 flex items-center gap-3 border-b border-white/[0.09] pb-5">
          {index && (
            <span className="font-mono text-[0.62rem] tracking-[0.2em] text-lime">{index}</span>
          )}
          <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
          <span className="eyebrow">{eyebrow}</span>
        </div>

        <div
          className={cn(
            "grid gap-10 pt-9",
            image ? "lg:grid-cols-[1.25fr_0.75fr] lg:gap-12" : "",
            compact ? "lg:pt-10" : "lg:pt-14",
          )}
        >
          <div>
            <h1 className="display text-display-lg text-bone">
              <HeroWords lines={title} as="div" className="display text-display-lg text-bone" delay={0.1} />
              {accent && (
                <motion.span
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
                  className="mt-5 block max-w-2xl font-display text-[clamp(1.15rem,2.4vw,1.8rem)] uppercase leading-[1.15] tracking-[-0.02em] text-lime"
                >
                  {accent}
                </motion.span>
              )}
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
              className="mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-bone-dim/70 md:text-[1.06rem]"
            >
              {intro}
            </motion.p>

            {meta && (
              <motion.dl
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="mt-9 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-white/[0.09] pt-6 sm:grid-cols-3"
              >
                {meta.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted">
                      {m.label}
                    </dt>
                    <dd className="mt-1.5 font-display text-[0.92rem] uppercase tracking-[0.04em] text-bone/85">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            )}
          </div>

          {hasVisual && (
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.3, delay: 0.2, ease: EASE }}
              className="relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-white/[0.08] bg-ink-900 lg:aspect-[4/5]">
                {visual === "brand" ? (
                  <>
                    <div
                      className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(201,250,69,0.16),transparent_62%)]"
                      aria-hidden
                    />
                    <div className="absolute inset-0 bg-grid-fine opacity-[0.35]" aria-hidden />
                    {/* Brand plate: emblem above the wordmark, generously scaled */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-10">
                      <Emblem className="h-[42%] w-auto text-bone/90 drop-shadow-[0_0_60px_rgba(201,250,69,0.18)]" />
                      <Wordmark className="w-[74%] text-bone" />
                    </div>
                    <span className="absolute left-3 top-3 h-4 w-4 border-l border-t border-lime/40" aria-hidden />
                    <span className="absolute right-3 top-3 h-4 w-4 border-r border-t border-lime/40" aria-hidden />
                    <span className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-lime/40" aria-hidden />
                    <span className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-lime/40" aria-hidden />
                  </>
                ) : (
                  <>
                    <Image
                      src={image!}
                      alt={imageAlt ?? ""}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                      style={{ objectPosition: imagePosition }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 h-4 w-4 border-l border-t border-lime/50" aria-hidden />
                    <span className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-lime/50" aria-hidden />
                  </>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  );
}
