"use client";

import { approach } from "@/content/services";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

export function ApproachSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="relative border-t border-white/[0.08] py-section" id="methode">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
              <span className="eyebrow">Notre méthode</span>
            </div>
            <h2 className="display text-display-md text-bone">
              Quatre étapes.
              <br />
              <span className="text-outline">Zéro zone d'ombre.</span>
            </h2>
            <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-bone-dim/70">
              Un cadre de travail clair, du premier échange au suivi après livraison.
              À chaque étape, vous savez où nous en sommes et ce que vous obtenez.
            </p>
          </div>

          <Stagger className="flex flex-col" stagger={0.1}>
            {approach.map((step) => (
              <StaggerItem key={step.index}>
                <div className="group relative border-t border-white/[0.09] py-8 transition-colors last:border-b hover:border-lime/30">
                  <div className="flex gap-6 md:gap-10">
                    <span className="font-mono text-[0.7rem] tracking-[0.18em] text-lime">
                      {step.index}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-[1.45rem] uppercase tracking-[-0.01em] text-bone transition-colors group-hover:text-lime md:text-[1.7rem]">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-[0.94rem] leading-relaxed text-bone-dim/60">
                        {step.text}
                      </p>
                    </div>
                  </div>
                  <span
                    className="absolute bottom-0 left-0 h-px w-0 bg-lime/50 transition-all duration-700 ease-editorial group-hover:w-full"
                    aria-hidden
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {!compact && (
          <Reveal className="mt-14 flex flex-wrap items-center gap-4" delay={0.1}>
            <p className="max-w-md text-[0.9rem] text-muted">
              Vous avez un projet mais pas encore de brief ? C'est normal. C'est
              précisément là que notre méthode commence.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
