import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureList } from "@/components/sections/feature-list";
import { SplitStatement } from "@/components/sections/split-statement";
import { ApproachSection } from "@/components/sections/approach-section";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { dictionaries } from "@/content/dictionaries";
import { servicesCopy } from "@/content/services";
import { siteCopy } from "@/content/site";
import { localePath, type Locale } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function meta(locale: Locale) {
  const t = dictionaries[locale].marketing;
  return buildMetadata({
    locale,
    page: "marketing",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export function DigitalMarketingView({ locale }: { locale: Locale }) {
  const l = locale;
  const t = dictionaries[l].marketing;
  const nav = siteCopy[l].nav;
  const division = servicesCopy[l].divisions.find((d) => d.page === "marketing")!;

  return (
    <>
      <PageHero
        locale={l}
        eyebrow={t.eyebrow}
        index={division.index}
        breadcrumb={[
          { label: nav.home, href: localePath(l, "home") },
          { label: nav.expertise, href: localePath(l, "expertise") },
          { label: division.shortTitle },
        ]}
        title={t.title}
        accent={t.accent}
        intro={t.intro}
        image="/images/svc-marketing.jpg"
        imageAlt={t.imageAlt}
        meta={t.meta}
      />

      {/* Pillars */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow={t.pillarsEyebrow}
            title={
              <>
                {t.pillarsTitleA}
                <br />
                <span className="text-outline">{t.pillarsTitleB}</span>
              </>
            }
            intro={t.pillarsIntro}
            className="mb-12"
          />
          <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="group h-full bg-ink px-6 py-8 transition-colors hover:bg-ink-900">
                  <span className="font-mono text-[0.58rem] tracking-[0.2em] text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-[1.2rem] uppercase text-bone transition-colors group-hover:text-lime">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-bone-dim/60">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow={t.servicesEyebrow}
            title={
              <>
                {t.servicesTitleA}
                <br />
                <span className="text-lime">{t.servicesTitleB}</span>
              </>
            }
            intro={t.servicesIntro}
            className="mb-14"
          />
          <FeatureList items={t.offerings} columns={2} />
        </div>
      </section>

      <SplitStatement
        label={t.statementLabel}
        lines={t.statementLines}
        text={t.statementText}
        footnote={t.statementFootnote}
      />

      <ApproachSection locale={l} compact />

      <CtaBand
        locale={l}
        title={t.ctaTitle}
        text={t.ctaText}
        primaryLabel={t.ctaPrimary}
        eyebrow={t.ctaEyebrow}
        visual="image"
        image="/images/svc-marketing.jpg"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: nav.home, path: localePath(l, "home") },
              { name: nav.expertise, path: localePath(l, "expertise") },
              { name: division.shortTitle, path: localePath(l, "marketing") },
            ]),
            serviceSchema({
              name: division.title,
              description: t.metaDescription,
              path: localePath(l, "marketing"),
              locale: l,
            }),
          ]),
        }}
      />
    </>
  );
}
