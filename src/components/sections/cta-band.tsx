"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Atmosphere } from "@/components/ui/atmosphere";
import { LinesReveal, Reveal } from "@/components/ui/reveal";
import { defaultWhatsappMessage, site, whatsappUrl } from "@/content/site";

type CtaBandProps = {
  eyebrow?: string;
  title: string[];
  text?: string;
  primaryLabel?: string;
  image?: string;
};

export function CtaBand({
  eyebrow = "Prochaine étape",
  title,
  text = "Décrivez-nous votre contexte. Nous revenons vers vous avec une première lecture du besoin et une proposition d'approche — sans engagement.",
  primaryLabel = "Démarrer un projet",
  image,
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.08] bg-ink-950 py-section">
      {image ? (
        <>
          <Image
            src={image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.22]"
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/80 to-ink-950" />
        </>
      ) : (
        <Atmosphere grid={false} scan={false} />
      )}

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
              <span className="eyebrow">{eyebrow}</span>
            </div>
            <LinesReveal
              lines={title}
              className="display text-display-lg text-bone"
              as="h2"
            />
          </div>

          <Reveal delay={0.15} className="lg:pb-2">
            <p className="text-[0.98rem] leading-relaxed text-bone-dim/70">{text}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn btn-primary">
                <span>
                  {primaryLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
              <a
                href={whatsappUrl(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <span>
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  WhatsApp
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
