import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ValuesGrid } from "@/components/sections/values-grid";
import { ApproachSection } from "@/components/sections/approach-section";
import { SplitStatement } from "@/components/sections/split-statement";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { MapPin, Phone, Mail } from "lucide-react";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { site, siteCopy } from "@/content/site";
import { dictionaries } from "@/content/dictionaries";
import { existsSync } from "node:fs";
import path from "node:path";
import { localePath, type Locale } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function meta(locale: Locale) {
  const t = dictionaries[locale].about;
  return buildMetadata({
    locale,
    page: "about",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export function AboutView({ locale }: { locale: Locale }) {
  const l = locale;
  const t = dictionaries[l].about;
  const nav = siteCopy[l].nav;

  return (
    <>
      <PageHero
        locale={l}
        eyebrow={t.eyebrow}
        breadcrumb={[
          { label: nav.home, href: localePath(l, "home") },
          { label: t.eyebrow },
        ]}
        title={t.title}
        accent={t.accent}
        intro={t.intro}
        image="/images/about.jpg"
        imageAlt={t.imageAlt}
        meta={t.meta}
      />

      {/* Philosophy */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
                <span className="eyebrow">{t.philosophyEyebrow}</span>
              </div>
              <h2 className="display text-display-md text-bone">
                {t.philosophyTitle[0]}
                <br />
                {t.philosophyTitle[1]}
                <br />
                <span className="text-lime">{t.philosophyTitle[2]}</span>
              </h2>
            </div>

            <div className="flex flex-col gap-6 lg:pt-4">
              <Reveal>
                <p className="text-[1.05rem] leading-relaxed text-bone-dim/75">
                  {t.philosophyP1}
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-[0.98rem] leading-relaxed text-bone-dim/60">
                  {t.philosophyP2}
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="text-[0.98rem] leading-relaxed text-bone-dim/60">
                  {t.philosophyP3}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Managing director */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-[0.45fr_0.55fr] lg:gap-16">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden border border-white/[0.08] bg-ink-900">
                  {/*
                    Portrait of Mohamed Amine Knani.
                    Drop the photograph at /public/images/director.jpg and it renders
                    automatically; the styled fallback stays until the file exists.
                  */}
                  <DirectorPortrait note={t.directorPhotoNote} alt={t.directorName} />
                  <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-white/[0.08] bg-ink-950/70 px-4 py-3 backdrop-blur-sm">
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/60">
                      {site.city}, {siteCopy[l].countryName}
                    </span>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-lime">
                      {t.directorEyebrow}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col justify-center">
              <span className="eyebrow">{t.directorEyebrow}</span>
              <h2 className="mt-4 display text-display-sm text-bone">{t.directorName}</h2>
              <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-lime">
                {t.directorRole}
              </p>

              <p className="mt-7 text-[1rem] leading-relaxed text-bone-dim/70">
                {t.directorP1}
              </p>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-bone-dim/60">
                {t.directorP2}
              </p>

              <div className="mt-8 grid gap-3 border-t border-white/[0.08] pt-6">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="group flex items-center gap-3 text-[0.9rem] text-bone-dim/70 transition-colors hover:text-lime"
                >
                  <Phone className="h-3.5 w-3.5 text-lime/70" aria-hidden />
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-3 text-[0.9rem] text-bone-dim/70 transition-colors hover:text-lime"
                >
                  <Mail className="h-3.5 w-3.5 text-lime/70" aria-hidden />
                  {site.email}
                </a>
                <span className="flex items-center gap-3 text-[0.9rem] text-bone-dim/70">
                  <MapPin className="h-3.5 w-3.5 text-lime/70" aria-hidden />
                  {siteCopy[l].address}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow={t.valuesEyebrow}
            title={
              <>
                {t.valuesTitleA}
                <br />
                <span className="text-outline">{t.valuesTitleB}</span>
              </>
            }
            className="mb-14"
          />
          <ValuesGrid locale={l} columns={2} />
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
        image="/images/about.jpg"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            organizationSchema(l),
            breadcrumbSchema([
              { name: nav.home, path: localePath(l, "home") },
              { name: t.eyebrow, path: localePath(l, "about") },
            ]),
          ]),
        }}
      />
    </>
  );
}

const DIRECTOR_IMAGE = "/images/director.jpg";

/** True once the portrait file exists in /public/images. */
function directorImageExists() {
  try {
    return existsSync(path.join(process.cwd(), "public", DIRECTOR_IMAGE));
  } catch {
    return false;
  }
}

/**
 * Renders the portrait photo when /public/images/director.jpg exists.
 * Until then, shows a restrained monogram placeholder instead of a broken image.
 */
function DirectorPortrait({ note, alt }: { note: string; alt: string }) {
  if (directorImageExists()) {
    return (
      <Image
        src={DIRECTOR_IMAGE}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        className="object-cover"
        priority={false}
      />
    );
  }

  return (
    <>
      <div className="absolute inset-0 bg-grid-fine opacity-40" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(201,250,69,0.16),transparent_65%)]"
        aria-hidden
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <span className="font-display text-[clamp(3.5rem,10vw,6rem)] uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(244,242,236,0.22)]">
          MAK
        </span>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-muted">
          {note}
        </span>
      </div>
    </>
  );
}
