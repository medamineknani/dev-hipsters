import { PageHero } from "@/components/sections/page-hero";
import { DivisionBlock } from "@/components/sections/division-block";
import { ApproachSection } from "@/components/sections/approach-section";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { breadcrumbSchema } from "@/lib/schema";
import { dictionaries } from "@/content/dictionaries";
import { servicesCopy } from "@/content/services";
import { siteCopy } from "@/content/site";
import { localePath, type Locale } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function meta(locale: Locale) {
  const t = dictionaries[locale].expertise;
  return buildMetadata({
    locale,
    page: "expertise",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export function ExpertiseView({ locale }: { locale: Locale }) {
  const l = locale;
  const t = dictionaries[l].expertise;
  const divisions = servicesCopy[l].divisions;
  const homeLabel = siteCopy[l].nav.home;

  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        breadcrumb={[
          { label: homeLabel, href: localePath(l, "home") },
          { label: t.eyebrow },
        ]}
        title={t.title}
        accent={t.accent}
        intro={t.intro}
        compact
      />

      <section className="py-section">
        <div className="shell">
          <SectionHeading
            eyebrow={t.overviewEyebrow}
            title={
              <>
                {t.overviewTitleA}
                <br />
                <span className="text-outline">{t.overviewTitleB}</span>
              </>
            }
            intro={t.overviewIntro}
          />
        </div>
      </section>

      {divisions.map((division, i) => (
        <DivisionBlock key={division.page} division={division} index={i} locale={l} />
      ))}

      <ApproachSection locale={l} compact />

      <CtaBand
        locale={l}
        title={t.ctaTitle}
        text={t.ctaText}
        primaryLabel={t.ctaPrimary}
        eyebrow={t.ctaEyebrow}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: homeLabel, path: localePath(l, "home") },
              { name: t.eyebrow, path: localePath(l, "expertise") },
            ]),
          ]),
        }}
      />
    </>
  );
}
