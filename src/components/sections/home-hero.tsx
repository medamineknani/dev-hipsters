"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { divisions } from "@/content/services";
import { Emblem } from "@/components/brand/logo";
import { Atmosphere } from "@/components/ui/atmosphere";
import { HeroWords } from "@/components/ui/reveal";
import { defaultWhatsappMessage, whatsappUrl } from "@/content/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.35]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-ink pb-0 pt-[6.5rem] md:pt-28"
      aria-labelledby="hero-title"
    >
      <Atmosphere />

      <div className="shell relative">
        {/* Eyebrow strip */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/[0.09] pb-5"
        >
          <span className="flex items-center gap-2.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-lime" />
            </span>
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-bone/70">
              Agence digitale · Sousse, Tunisie
            </span>
          </span>
          <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden />
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted">
            Développement · Marketing · Studio
          </span>
        </motion.div>

        <div className="grid gap-10 pt-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8 lg:pt-14">
          {/* Headline block */}
          <div className="relative">
            <h1 className="display text-display-xl text-bone">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "115%", rotate: 2.5, opacity: 0 }}
                  animate={{ y: "0%", rotate: 0, opacity: 1 }}
                  transition={{ duration: 1.15, ease: EASE }}
                >
                  WE BUILD
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "115%", rotate: 2.5, opacity: 0 }}
                  animate={{ y: "0%", rotate: 0, opacity: 1 }}
                  transition={{ duration: 1.15, delay: 0.11, ease: EASE }}
                >
                  DIGITAL
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "115%", rotate: 2.5, opacity: 0 }}
                  animate={{ y: "0%", rotate: 0, opacity: 1 }}
                  transition={{ duration: 1.15, delay: 0.22, ease: EASE }}
                >
                  EXPERIENCES
                </motion.span>
              </span>
              <span className="mt-3 block font-display text-[clamp(1.15rem,2.5vw,1.95rem)] uppercase leading-[1.15] tracking-[-0.03em] text-lime">
                <motion.span
                  className="block overflow-hidden"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
                >
                  That move businesses forward.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.62, ease: EASE }}
              className="mt-8 max-w-xl text-[1.02rem] leading-relaxed text-bone-dim/70 md:text-[1.08rem]"
            >
              Des plateformes numériques à la transformation digitale, des stratégies
              marketing au storytelling visuel : nous aidons les entreprises ambitieuses
              à transformer leurs idées en impact concret.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.72, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link href="/contact" className="btn btn-primary">
                <span>
                  Parlons de votre projet
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
              <a href="#expertises" className="btn btn-ghost">
                <span>
                  Nos expertises
                  <ArrowDown className="h-4 w-4" aria-hidden />
                </span>
              </a>
              <a
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 flex items-center gap-2 px-2 py-2 font-display text-[0.72rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Emblem — the brand mark, front and centre */}
          <motion.div
            style={{ y: imageY, opacity: fade }}
            initial={reduce ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
            className="relative hidden lg:block"
          >
            <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden border border-white/[0.07] bg-ink-900/40">
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(201,250,69,0.16),transparent_62%)]"
                aria-hidden
              />
              <div className="absolute inset-0 bg-grid-fine opacity-[0.35]" aria-hidden />

              <Emblem
                className="relative z-10 h-[74%] w-auto text-bone/90 drop-shadow-[0_0_60px_rgba(201,250,69,0.18)]"
                title="Emblème Dev Hipsters"
              />

              {/* Technical corner marks */}
              <span className="absolute left-3 top-3 h-4 w-4 border-l border-t border-lime/40" aria-hidden />
              <span className="absolute right-3 top-3 h-4 w-4 border-r border-t border-lime/40" aria-hidden />
              <span className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-lime/40" aria-hidden />
              <span className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-lime/40" aria-hidden />

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between bg-ink-950/70 px-3 py-2 backdrop-blur-sm">
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-bone/60">
                  Sousse — Tunisie
                </span>
                <span className="font-mono text-[0.55rem] tracking-[0.2em] text-lime">
                  {"{ / }"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Division selector */}
        <motion.nav
          aria-label="Nos trois domaines d'expertise"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          className="mt-14 grid border-t border-white/[0.09] md:mt-16 md:grid-cols-3"
        >
          {divisions.map((d, i) => (
            <Link
              key={d.slug}
              href={d.href}
              className={`group relative flex items-center justify-between gap-4 border-b border-white/[0.09] py-5 transition-colors md:border-b-0 md:border-r md:py-6 md:pr-6 ${
                i === 0 ? "md:pl-0" : "md:pl-6"
              } ${i === 2 ? "md:border-r-0" : ""} hover:bg-white/[0.02]`}
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[0.58rem] tracking-[0.2em] text-lime">
                  {d.index}
                </span>
                <span className="font-display text-[0.85rem] uppercase tracking-[0.1em] text-bone/85 transition-colors group-hover:text-lime">
                  {d.shortTitle}
                </span>
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-muted transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                aria-hidden
              />
              <span
                className="absolute bottom-0 left-0 h-px w-0 bg-lime transition-all duration-700 ease-editorial group-hover:w-full"
                aria-hidden
              />
            </Link>
          ))}
        </motion.nav>
      </div>
    </section>
  );
}
