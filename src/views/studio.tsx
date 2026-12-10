import Image from "next/image";
import { Circle } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureList } from "@/components/sections/feature-list";
import { SplitStatement } from "@/components/sections/split-statement";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { dictionaries } from "@/content/dictionaries";
import { servicesCopy } from "@/content/services";
import { siteCopy } from "@/content/site";
import { localePath, type Locale } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function meta(locale: Locale) {
  const t = dictionaries[locale].studio;
  return buildMetadata({
    locale,
    page: "studio",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export function ContentStudioView({ locale }: { locale: Locale }) {
  const l = locale;
  const t = dictionaries[l].studio;
  const nav = siteCopy[l].nav;
  const division = servicesCopy[l].divisions.find((d) => d.page === "studio")!;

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
        image="/images/studio-hero.jpg"
        imageAlt={t.imageAlt}
        meta={t.meta}
      >
        {/* Status notice — honest about the studio stage */}
        <Reveal>
          <div className="flex flex-col gap-4 border border-lime/25 bg-lime/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3.5">
              <Circle className="mt-1 h-2.5 w-2.5 shrink-0 animate-pulse-dot fill-lime text-lime" aria-hidden />
              <div>
                <p className="font-display text-[0.8rem] uppercase tracking-[0.12em] text-lime">
                  {t.noticeTitle}
                </p>
                <p className="mt-1.5 max-w-2xl text-[0.88rem] leading-relaxed text-bone-dim/70">
                  {t.noticeText}
                </p>
              </div>
            </div>
            <a
              href={`${localePath(l, "contact")}?service=studio`}
              className="btn btn-ghost shrink-0 !border-lime/40 !px-5 !py-3 !text-lime"
            >
              <span>{t.noticeCta}</span>
            </a>
          </div>
        </Reveal>
      </PageHero>

      {/* Concept */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
                <span className="eyebrow">{t.conceptEyebrow}</span>
              </div>
              <h2 className="display text-display-md text-bone">
                {t.conceptTitleA}
                <br />
                <span className="text-outline">{t.conceptTitleB}</span>
              </h2>
            </div>

            <div className="flex flex-col gap-6">
              <Reveal>
                <p className="text-[1.02rem] leading-relaxed text-bone-dim/75">{t.conceptP1}</p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-[0.96rem] leading-relaxed text-bone-dim/60">{t.conceptP2}</p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-2 grid grid-cols-2 gap-px bg-white/[0.08] sm:grid-cols-4">
                  {t.conceptChips.map((item) => (
                    <div key={item} className="bg-ink px-4 py-5">
                      <span className="font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.14em] text-bone/70">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Two-image composition */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
                <Image
                  src="/images/svc-studio.jpg"
                  alt={t.imageAlt2}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
                <Image
                  src="/images/studio-hero.jpg"
                  alt={t.imageAlt3}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink-950/80 to-transparent p-5">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-bone/70">
                    {t.imageCaption}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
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
          <FeatureList items={t.services} columns={3} />
        </div>
      </section>

      {/* Production flow */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow={t.flowEyebrow}
            title={t.flowTitle}
            className="mb-12"
          />
          <ol className="grid border-t border-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
            {t.flow.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.07} as="li">
                <div className="relative h-full border-b border-white/[0.08] py-8 md:border-r md:pr-6 lg:pl-6 lg:first:pl-0">
                  <span className="font-mono text-[0.58rem] tracking-[0.2em] text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-[1.05rem] uppercase text-bone">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-bone-dim/60">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <SplitStatement
        label={t.statementLabel}
        lines={t.statementLines}
        text={t.statementText}
        footnote={t.statementFootnote}
      />

      <CtaBand
        locale={l}
        title={t.ctaTitle}
        text={t.ctaText}
        primaryLabel={t.ctaPrimary}
        eyebrow={t.ctaEyebrow}
        visual="image"
        image="/images/svc-studio.jpg"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: nav.home, path: localePath(l, "home") },
              { name: nav.expertise, path: localePath(l, "expertise") },
              { name: division.shortTitle, path: localePath(l, "studio") },
            ]),
            serviceSchema({
              name: division.title,
              description: t.metaDescription,
              path: localePath(l, "studio"),
              locale: l,
            }),
          ]),
        }}
      />
    </>
  );
}
