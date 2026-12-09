import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone, UserRound } from "lucide-react";
import { Atmosphere } from "@/components/ui/atmosphere";
import { HeroWords, Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { breadcrumbSchema } from "@/lib/schema";
import { site, siteCopy, whatsappUrl } from "@/content/site";
import { dictionaries } from "@/content/dictionaries";
import { isLocale, localeA11y, localePath, type Locale } from "@/i18n/config";
import { buildMetadata } from "@/lib/metadata";

export function meta(locale: Locale) {
  const t = dictionaries[locale].contact;
  return buildMetadata({
    locale,
    page: "contact",
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export function ContactView({ locale }: { locale: Locale }) {
  const l = locale;
  const t = dictionaries[l].contact;
  const copy = siteCopy[l];
  const directorAlt = dictionaries[l].about.directorAlt;

  const channels = [
    {
      icon: Phone,
      label: t.channels[0].label,
      value: site.phone,
      href: `tel:${site.phoneHref}`,
      hint: t.channels[0].hint,
      external: false,
    },
    {
      icon: Mail,
      label: t.channels[1].label,
      value: site.email,
      href: `mailto:${site.email}`,
      hint: t.channels[1].hint,
      external: false,
    },
    {
      icon: MessageCircle,
      label: t.channels[2].label,
      value: t.channels[2].value,
      href: whatsappUrl(copy.defaultWhatsappMessage),
      hint: t.channels[2].hint,
      external: true,
    },
  ];

  return (
    <>
      {/* ── Heading + channels ── */}
      <section className="relative overflow-hidden bg-ink pb-14 pt-[6.5rem] md:pt-32">
        <Atmosphere grid={false} />

        <div className="shell relative">
          <nav aria-label={localeA11y[l].breadcrumb}>
            <ol className="flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
              <li>
                <Link href={localePath(l, "home")} className="transition-colors hover:text-lime">
                  {copy.nav.home}
                </Link>
              </li>
              <li aria-hidden className="opacity-40">
                /
              </li>
              <li>
                <span aria-current="page" className="text-bone/70">
                  {t.eyebrow}
                </span>
              </li>
            </ol>
          </nav>

          <div className="mt-8 flex items-center gap-3 border-b border-white/[0.09] pb-5">
            <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
            <span className="eyebrow">{t.eyebrow}</span>
          </div>

          <div className="grid gap-10 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-14">
            <div>
              <HeroWords
                lines={t.titleLines}
                className="display text-display-lg text-bone"
                delay={0.08}
              />
              <Reveal delay={0.3}>
                <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-bone-dim/70">
                  {t.intro}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="lg:pt-3">
              <div className="grid gap-px bg-white/[0.08]">
                {channels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between gap-4 bg-ink px-5 py-5 transition-colors hover:bg-ink-900"
                  >
                    <span className="flex items-center gap-4">
                      <c.icon className="h-4 w-4 shrink-0 text-lime" aria-hidden />
                      <span>
                        <span className="block font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted">
                          {c.label}
                        </span>
                        <span className="mt-1 block font-display text-[0.95rem] tracking-[0.02em] text-bone group-hover:text-lime">
                          {c.value}
                        </span>
                        <span className="mt-0.5 block text-[0.72rem] text-muted">{c.hint}</span>
                      </span>
                    </span>
                    <span
                      className="font-display text-[0.9rem] text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-lime"
                      aria-hidden
                    >
                      →
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Form + details ── */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
            <div>
              <div className="mb-8 flex items-baseline gap-3">
                <span className="font-mono text-[0.6rem] tracking-[0.2em] text-lime">01</span>
                <h2 className="font-display text-[1.3rem] uppercase tracking-[-0.01em] text-bone">
                  {t.formTitle}
                </h2>
              </div>
              <Suspense
                fallback={
                  <div className="h-[36rem] animate-pulse border border-white/[0.08] bg-ink-900/40" />
                }
              >
                <ContactForm locale={l} />
              </Suspense>
            </div>

            {/* Side info */}
            <aside className="flex flex-col gap-8 lg:border-l lg:border-white/[0.08] lg:pl-10">
              <div>
                <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-muted">
                  {t.stickyTitle}
                </h2>

                {/* Direct line to the managing director */}
                <div className="mt-5 flex items-center gap-4 border-b border-white/[0.08] pb-5">
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden border border-white/10 bg-ink-900">
                    <Image
                      src="/images/director.jpg"
                      alt={directorAlt}
                      fill
                      sizes="64px"
                      className="object-cover object-[50%_18%]"
                    />
                  </span>
                  <span>
                    <span className="block font-display text-[0.9rem] uppercase tracking-[0.02em] text-bone">
                      {dictionaries[l].about.directorName}
                    </span>
                    <span className="mt-1 block font-mono text-[0.55rem] uppercase tracking-[0.16em] text-lime">
                      {dictionaries[l].about.directorRole}
                    </span>
                  </span>
                </div>

                <dl className="mt-5 flex flex-col gap-5">
                  <div className="flex gap-3">
                    <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
                    <div>
                      <dt className="text-[0.72rem] text-muted">{t.companyLabel}</dt>
                      <dd className="mt-0.5 text-[0.9rem] text-bone/85">
                        Dev Hipsters
                        <span className="mt-0.5 block text-[0.82rem] text-bone-dim/60">
                          {t.companyDirector}
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
                    <div>
                      <dt className="text-[0.72rem] text-muted">{t.addressLabel}</dt>
                      <dd className="mt-0.5 text-[0.9rem] text-bone/85">
                        {t.addressValue}
                        <span className="mt-0.5 block text-[0.8rem] text-bone-dim/55">
                          {t.addressNote}
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
                    <div>
                      <dt className="text-[0.72rem] text-muted">{t.phoneLabel}</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`tel:${site.phoneHref}`}
                          className="text-[0.9rem] text-bone/85 transition-colors hover:text-lime"
                        >
                          {site.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
                    <div>
                      <dt className="text-[0.72rem] text-muted">{t.emailLabel}</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${site.email}`}
                          className="break-all text-[0.9rem] text-bone/85 transition-colors hover:text-lime"
                        >
                          {site.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
                    <div>
                      <dt className="text-[0.72rem] text-muted">{t.hoursLabel}</dt>
                      <dd className="mt-0.5 text-[0.9rem] text-bone/85">{copy.hours}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="border border-white/[0.08] bg-ink-900/40 p-5">
                <p className="font-display text-[0.78rem] uppercase tracking-[0.12em] text-lime">
                  {t.helpTitle}
                </p>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-bone-dim/60">
                  {t.helpText}
                </p>
                <a
                  href={whatsappUrl(copy.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost mt-4 w-full !px-4 !py-3"
                >
                  <span>{t.helpCta}</span>
                </a>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-muted">
                  {t.nextTitle}
                </h2>
                <ol className="mt-4 flex flex-col gap-3.5">
                  {t.nextSteps.map((step, i) => (
                    <li
                      key={step}
                      className="flex gap-3 text-[0.84rem] leading-relaxed text-bone-dim/60"
                    >
                      <span className="font-mono text-[0.6rem] text-lime">0{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: copy.nav.home, path: localePath(l, "home") },
              { name: t.eyebrow, path: localePath(l, "contact") },
            ]),
          ]),
        }}
      />
    </>
  );
}
