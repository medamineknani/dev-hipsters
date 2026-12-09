"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { servicesCopy } from "@/content/services";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/i18n/config";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

/**
 * Portfolio grid driven by `src/content/services.ts → portfolio`.
 * Entries with `image: null` render an editorial placeholder, so the section
 * is presentable before real case studies are added.
 */
export function PortfolioSection({ locale }: { locale: Locale }) {
  const portfolio = servicesCopy[locale].portfolio;
  const t = dictionaries[locale].home;

  return (
    <section className="border-t border-white/[0.08] py-section" id="realisations">
      <div className="shell">
        <SectionHeading
          eyebrow={t.portfolioEyebrow}
          title={
            <>
              {t.portfolioTitleA}
              <br />
              <span className="text-outline">{t.portfolioTitleB}</span>
            </>
          }
          intro={t.portfolioIntro}
        />

        <Stagger className="mt-12 grid gap-px bg-white/[0.08] sm:grid-cols-2" stagger={0.08}>
          {portfolio.map((item, i) => (
            <StaggerItem key={i}>
              <article className="group relative h-full bg-ink">
                <div className="relative aspect-[16/10] overflow-hidden bg-ink-800">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={`${item.title} — ${item.category}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[1s] ease-editorial group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-grid-fine opacity-40" />
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(201,250,69,0.13),transparent_60%)]" />
                      <span className="relative font-display text-[clamp(2.5rem,7vw,4.5rem)] uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(244,242,236,0.18)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute bottom-3 left-4 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted">
                        {t.portfolioPlaceholder}
                      </span>
                    </div>
                  )}
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-white/20 bg-ink-950/60 text-bone opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 border-t border-white/[0.08] py-5">
                  <div>
                    <h3 className="font-display text-[1rem] uppercase tracking-[0.02em] text-bone/85">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.82rem] text-muted">{item.description}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                    {item.category}
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <p className="mt-8 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
          ← {t.portfolioHint}{" "}
          <code className="text-bone/60">src/content/services.ts</code>
        </p>
      </div>
    </section>
  );
}
