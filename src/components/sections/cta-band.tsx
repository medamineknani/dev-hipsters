"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Atmosphere } from "@/components/ui/atmosphere";
import { LinesReveal, Reveal } from "@/components/ui/reveal";
import { site, siteCopy, whatsappUrl } from "@/content/site";
import { localePath, type Locale } from "@/i18n/config";

type CtaBandProps = {
  locale: Locale;
  eyebrow?: string;
  title: string[];
  text?: string;
  primaryLabel?: string;
  /**
   * Visual treatment of the band.
   * - "director": Mohamed Amine Knani's portrait, kept to the right column.
   * - "image":    a section photograph, heavily scrimmed behind the copy.
   * - "none":     atmosphere only.
   */
  visual?: "director" | "image" | "none";
  image?: string;
  imageAlt?: string;
};

const defaultText = {
  fr: "Décrivez-nous votre contexte. Nous revenons vers vous avec une première lecture du besoin et une proposition d'approche — sans engagement.",
  en: "Tell us about your context. We'll come back with a first read on your needs and a proposed approach — no strings attached.",
};

function dictionariesEyebrow(locale: Locale) {
  return locale === "fr" ? "Prochaine étape" : "Next step";
}

export function CtaBand({
  locale,
  eyebrow,
  title,
  text,
  primaryLabel,
  visual = "none",
  image,
  imageAlt,
}: CtaBandProps) {
  const t = siteCopy[locale];
  const resolvedEyebrow = eyebrow ?? dictionariesEyebrow(locale);
  const resolvedText = text ?? defaultText[locale];
  const resolvedPrimary = primaryLabel ?? t.cta.startProject;
  return (
    <section className="relative overflow-hidden border-t border-white/[0.08] bg-ink-950 py-section">
      {visual === "director" ? (
        <>
          {/*
            Portrait column. On large screens it occupies the right 46% so the
            face is never cropped by the section height; on small screens it
            fades behind the copy with a heavier scrim for legibility.
          */}
          <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block" aria-hidden>
            <Image
              src="/images/director-wide.jpg"
              alt=""
              fill
              sizes="46vw"
              className="object-cover object-[50%_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-ink-950/40" />
          </div>

          <div className="absolute inset-0 lg:hidden" aria-hidden>
            <Image
              src="/images/director-wide.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[58%_22%] opacity-40"
            />
            <div className="absolute inset-0 bg-ink-950/70" />
          </div>

          {/* The portrait is decorative here; the copy carries the meaning */}
          {imageAlt ? <span className="sr-only">{imageAlt}</span> : null}
        </>
      ) : visual === "image" && image ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.28]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/85 to-ink-950"
            aria-hidden
          />
        </>
      ) : (
        <Atmosphere grid={false} scan={false} />
      )}

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
              <span className="eyebrow">{resolvedEyebrow}</span>
            </div>
            <LinesReveal
              lines={title}
              className="display text-display-lg text-bone"
              as="h2"
            />
          </div>

          <Reveal delay={0.15} className="lg:pb-2">
            <p className="text-[0.98rem] leading-relaxed text-bone-dim/70">{resolvedText}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href={localePath(locale, "contact")} className="btn btn-primary">
                <span>
                  {resolvedPrimary}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
              <a
                href={whatsappUrl(t.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <span>
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {t.cta.whatsapp}
                </span>
              </a>
            </div>

            <div className="mt-6 flex flex-col gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
              <a
                href={`tel:${site.phoneHref}`}
                className="flex items-center gap-2 transition-colors hover:text-lime"
              >
                <Phone className="h-3 w-3" aria-hidden />
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 transition-colors hover:text-lime"
              >
                <span aria-hidden className="text-lime">@</span>
                {site.email}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
