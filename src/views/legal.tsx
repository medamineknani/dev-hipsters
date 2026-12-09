import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { dictionaries } from "@/content/dictionaries";
import { site, siteCopy } from "@/content/site";
import { localePath, type Locale } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function meta(locale: Locale) {
  const t = dictionaries[locale].legal;
  return buildMetadata({
    locale,
    page: "legal",
    title: t.metaTitle,
    description: t.intro,
    noindex: true,
  });
}

export function LegalNoticeView({ locale }: { locale: Locale }) {
  const l = locale;
  const t = dictionaries[l].legal;
  const nav = siteCopy[l].nav;

  // Keep the entity details accurate in both languages
  const blocks = t.blocks.map((block) => ({
    ...block,
    body: block.body.map((p) =>
      p
        .replace(/\{legalName\}/g, site.legalName)
        .replace(/\{address\}/g, siteCopy[l].address)
        .replace(/\{director\}/g, site.managingDirector)
        .replace(/\{email\}/g, site.email)
        .replace(/\{phone\}/g, site.phone),
    ),
  }));

  return (
    <>
      <PageHero
        locale={l}
        eyebrow={t.eyebrow}
        breadcrumb={[
          { label: nav.home, href: localePath(l, "home") },
          { label: t.metaTitle },
        ]}
        title={t.title}
        intro={t.intro}
        compact
      />

      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <div className="max-w-3xl">
            {blocks.map((block, i) => (
              <Reveal key={block.title} delay={i * 0.04}>
                <div className="border-b border-white/[0.08] py-8 first:pt-0">
                  <h2 className="flex items-baseline gap-3 font-display text-[1.1rem] uppercase tracking-[0.01em] text-bone">
                    <span className="font-mono text-[0.6rem] text-lime">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {block.title}
                  </h2>
                  <div className="mt-4 flex flex-col gap-3 pl-8">
                    {block.body.map((p) => (
                      <p key={p} className="text-[0.92rem] leading-relaxed text-bone-dim/65">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
            <p className="mt-8 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
              {t.updated}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
