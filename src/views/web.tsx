import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureList } from "@/components/sections/feature-list";
import { SplitStatement } from "@/components/sections/split-statement";
import { ApproachSection } from "@/components/sections/approach-section";
import { TechStrip } from "@/components/sections/tech-strip";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { dictionaries } from "@/content/dictionaries";
import { servicesCopy } from "@/content/services";
import { siteCopy } from "@/content/site";
import { localePath, type Locale } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function meta(locale: Locale) {
  const t = dictionaries[locale].web;
  return buildMetadata({
    locale,
    page: "web",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export function WebDevelopmentView({ locale }: { locale: Locale }) {
  const l = locale;
  const t = dictionaries[l].web;
  const nav = siteCopy[l].nav;
  const division = servicesCopy[l].divisions.find((d) => d.page === "web")!;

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
        image="/images/svc-web.jpg"
        imageAlt={t.imageAlt}
        meta={t.meta}
      />

      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow={t.offeringsEyebrow}
            title={
              <>
                {t.offeringsTitleA}
                <br />
                <span className="text-outline">{t.offeringsTitleB}</span>
              </>
            }
            intro={t.offeringsIntro}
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

      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow={t.methodEyebrow}
            title={
              <>
                {t.methodTitleA}
                <br />
                <span className="text-lime">{t.methodTitleB}</span>
              </>
            }
            intro={t.methodIntro}
            className="mb-14"
          />
          <ol className="grid border-t border-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
            {t.method.map((step, i) => (
              <Reveal key={step.phase} delay={i * 0.07} as="li">
                <div className="group relative h-full border-b border-white/[0.08] py-8 md:border-r md:pr-6 lg:py-9 lg:pl-6 lg:first:pl-0">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-lime">
                    {String(i + 1).padStart(2, "0")} / {step.phase}
                  </span>
                  <h3 className="mt-4 font-display text-[1.05rem] uppercase leading-snug text-bone">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-bone-dim/60">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow={t.techEyebrow}
            title={t.techTitle}
            intro={t.techIntro}
            className="mb-12"
          />
          <TechStrip label={t.techLabel} items={t.tech} />
        </div>
      </section>

      <ApproachSection locale={l} compact />

      <CtaBand locale={l} title={t.ctaTitle} text={t.ctaText} primaryLabel={t.ctaPrimary} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: nav.home, path: localePath(l, "home") },
              { name: nav.expertise, path: localePath(l, "expertise") },
              { name: division.shortTitle, path: localePath(l, "web") },
            ]),
            serviceSchema({
              name: division.title,
              description: t.metaDescription,
              path: localePath(l, "web"),
              locale: l,
            }),
          ]),
        }}
      />
    </>
  );
}
