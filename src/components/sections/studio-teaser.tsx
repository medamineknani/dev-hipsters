"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Circle } from "lucide-react";
import { LinesReveal, Reveal } from "@/components/ui/reveal";
import { dictionaries } from "@/content/dictionaries";
import { siteCopy } from "@/content/site";
import { localePath, type Locale } from "@/i18n/config";

const tags = {
  fr: ["Reels & Shorts", "Films de marque", "UGC", "Photo produit", "Podcast", "Motion design"],
  en: ["Reels & Shorts", "Brand films", "UGC", "Product photo", "Podcast", "Motion design"],
};

const teaserText = {
  fr: "Nous préparons un espace de production dédié aux professionnels, entrepreneurs et marques : un lieu pensé pour créer des contenus qui portent une intention, du concept initial à la livraison finale. Le studio ouvre prochainement — les demandes de projet sont déjà ouvertes.",
  en: "We're preparing a production space for professionals, entrepreneurs and brands: a place designed to create content that carries intent, from the first concept to final delivery. The studio opens soon — project requests are already open.",
};

const ctaLabels = {
  fr: { discover: "Découvrir notre univers créatif", book: "Réserver une session" },
  en: { discover: "Discover our creative world", book: "Book a session" },
};

export function StudioTeaser({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].studio;
  const site = siteCopy[locale];
  const tags_ = tags[locale];
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", reduce ? "-6%" : "6%"]);

  return (
    <section className="relative border-t border-white/[0.08] bg-ink-950 py-section" id="studio">
      <div className="shell">
        <div ref={ref} className="relative overflow-hidden border border-white/[0.09] bg-ink-900">
          <div className="relative w-full overflow-hidden md:aspect-[21/9]">
            <motion.div style={{ y }} className="absolute inset-[-6%]">
              <Image
                src="/images/studio-hero.jpg"
                alt="Studio de production en préparation : cyclorama noir, projecteurs et filet lumineux vert acide"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-ink-950/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-transparent to-transparent" />

            {/* Upcoming badge */}
            <div className="absolute right-4 top-4 flex items-center gap-2 border border-lime/40 bg-ink-950/70 px-3 py-2 backdrop-blur-sm">
              <Circle className="h-2 w-2 animate-pulse-dot fill-lime text-lime" aria-hidden />
              <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-lime">
                {site.ui.studioBadge}
              </span>
            </div>

            {/* In flow on small screens (content drives the height, with top
                clearance for the badge); overlay from md up, where the 21/9
                frame is tall enough to hold it. */}
            <div className="relative inset-x-0 bottom-0 p-6 pt-16 md:absolute md:p-10 lg:p-12">
              <div className="max-w-2xl">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
                  <span className="eyebrow">Dev Hipsters Content Studio</span>
                </div>

                <LinesReveal
                  as="h2"
                  lines={t.title}
                  className="display text-[clamp(1.7rem,4.4vw,3.6rem)] leading-[0.98] text-bone"
                  delay={0.05}
                />

                <p className="mt-5 max-w-lg text-[0.96rem] leading-relaxed text-bone-dim/75">
                  {teaserText[locale]}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link href={localePath(locale, "studio")} className="btn btn-primary">
                    <span>
                      {ctaLabels[locale].discover}
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                  <Link
                    href={`${localePath(locale, "contact")}?service=studio`}
                    className="btn btn-ghost !border-white/25"
                  >
                    <span>{ctaLabels[locale].book}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] px-6 py-4 md:px-10">
            {tags_.map((t) => (
              <Reveal key={t} y={10} amount={0.6}>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-bone/55">
                  <span className="mr-2 text-lime">·</span>
                  {t}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
