import { HomeHero } from "@/components/sections/home-hero";
import { DivisionBlock } from "@/components/sections/division-block";
import { ApproachSection } from "@/components/sections/approach-section";
import { ValuesGrid } from "@/components/sections/values-grid";
import { StudioTeaser } from "@/components/sections/studio-teaser";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { CtaBand } from "@/components/sections/cta-band";
import { Marquee } from "@/components/ui/atmosphere";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { dictionaries } from "@/content/dictionaries";
import { servicesCopy } from "@/content/services";
import { localePath, type Locale } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function meta(locale: Locale) {
  const t = dictionaries[locale].home;
  return buildMetadata({
    locale,
    page: "home",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export function HomeView({ locale }: { locale: Locale }) {
  const l = locale;
  const t = dictionaries[l].home;
  const divisions = servicesCopy[l].divisions;

  return (
    <>
      <HomeHero locale={l} />

      {/* ── Introduction ── */}
      <section className="relative overflow-hidden border-t border-white/[0.08] py-section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
                <span className="eyebrow">{t.introEyebrow}</span>
              </div>
              <SectionHeading
                eyebrow=""
                title={
                  <>
                    {t.introTitleA}
                    <br />
                    <span className="text-lime">{t.introTitleB}</span>
                  </>
                }
              />
            </div>

            <Reveal delay={0.1} className="flex flex-col gap-6 lg:pt-16">
              <p className="text-[1.05rem] leading-relaxed text-bone-dim/75">{t.introP1}</p>
              <p className="text-[0.98rem] leading-relaxed text-bone-dim/60">{t.introP2}</p>
              <div className="mt-2 flex flex-wrap gap-8 border-t border-white/[0.08] pt-6">
                {t.stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="block font-display text-[2rem] leading-none text-bone">
                      {stat.value}
                    </span>
                    <span className="mt-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee items={t.marquee} />

      {/* ── Services ── */}
      <section id="expertises" aria-labelledby="expertises-title">
        <div className="shell pt-section">
          <SectionHeading
            id="expertises-title"
            eyebrow={t.servicesEyebrow}
            title={
              <>
                {t.servicesTitleA}
                <br />
                <span className="text-outline">{t.servicesTitleB}</span>
              </>
            }
            intro={t.servicesIntro}
            action={{ label: t.servicesAction, href: localePath(l, "expertise") }}
          />
        </div>

        {divisions.map((division, i) => (
          <DivisionBlock key={division.page} division={division} index={i} locale={l} />
        ))}
      </section>

      {/* ── Why Dev Hipsters ── */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow={t.whyEyebrow}
            title={
              <>
                {t.whyTitleLines[0]}
                <br />
                {t.whyTitleLines[1]}
                <br />
                <span className="text-lime">{t.whyTitleLines[2]}</span>
              </>
            }
            intro={t.whyIntro}
            className="mb-14"
          />
          <ValuesGrid locale={l} columns={2} />
        </div>
      </section>

      <ApproachSection locale={l} />

      <StudioTeaser locale={l} />

      <PortfolioSection locale={l} />

      <CtaBand
        locale={l}
        title={t.ctaTitle}
        primaryLabel={t.ctaPrimary}
        visual="director"
        imageAlt={dictionaries[l].about.directorAlt}
      />
    </>
  );
}
