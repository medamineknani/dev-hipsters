import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo, Wordmark } from "@/components/brand/logo";
import { site, siteCopy, whatsappUrl } from "@/content/site";
import { servicesCopy } from "@/content/services";
import { localePath, locales, type Locale } from "@/i18n/config";

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  const t = siteCopy[locale];
  const divisions = servicesCopy[locale].divisions;

  const navLinks = [
    { label: t.nav.home, href: localePath(locale, "home") },
    { label: t.nav.expertise, href: localePath(locale, "expertise") },
    { label: t.nav.about, href: localePath(locale, "about") },
    { label: t.nav.contact, href: localePath(locale, "contact") },
  ];

  const legal = [
    { label: locale === "fr" ? "Mentions légales" : "Legal notice", href: localePath(locale, "legal") },
    {
      label: locale === "fr" ? "Politique de confidentialité" : "Privacy policy",
      href: localePath(locale, "privacy"),
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-ink-950">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[28rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(201,250,69,0.07),transparent_70%)] blur-3xl"
        aria-hidden
      />

      <div className="shell relative">
        {/* Top row */}
        <div className="grid gap-12 py-16 md:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-8">
          <div className="max-w-xs">
            <Link href={localePath(locale, "home")} aria-label="Dev Hipsters" className="inline-block">
              <Logo size="sm" />
            </Link>
            <p className="mt-6 text-[0.9rem] leading-relaxed text-bone-dim/65">
              {t.shortDescription}
            </p>
            <a
              href={whatsappUrl(t.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border-b border-lime/40 pb-1 font-display text-[0.7rem] uppercase tracking-[0.16em] text-lime transition-colors hover:border-lime"
            >
              {t.cta.whatsapp}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>

          <FooterColumn title={t.ui.navigation}>
            {navLinks.map((l) => (
              <FooterLink key={l.href} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title={t.ui.expertise}>
            {divisions.map((d) => (
              <FooterLink key={d.page} href={localePath(locale, d.page)}>
                {d.shortTitle}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title={t.ui.contact}>
            <li className="flex gap-3 text-[0.88rem] leading-relaxed text-bone-dim/65">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
              <span>{t.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
              <a
                href={`tel:${site.phoneHref}`}
                className="text-[0.88rem] text-bone-dim/65 transition-colors hover:text-lime"
              >
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
              <a
                href={`mailto:${site.email}`}
                className="break-all text-[0.88rem] text-bone-dim/65 transition-colors hover:text-lime"
              >
                {site.email}
              </a>
            </li>
            <li className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
              {t.hours}
            </li>
          </FooterColumn>
        </div>

        {/* Socials */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] py-6">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted">
            {t.ui.followUs}
          </span>
          {t.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={`${s.label} — ${s.handle}`}
              {...(s.href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : { "aria-disabled": true, tabIndex: -1 })}
              className="link-underline font-display text-[0.68rem] uppercase tracking-[0.16em] text-bone-dim/70 transition-colors hover:text-lime"
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Bottom row */}
        <div className="flex flex-col gap-4 border-t border-white/[0.07] py-7 text-[0.72rem] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} Dev Hipsters. {t.ui.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legal.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-bone">
                {l.label}
              </Link>
            ))}
            <span className="hidden h-3 w-px bg-white/15 md:block" aria-hidden />
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em]">
              {t.addressShort}
            </span>
            <span className="hidden h-3 w-px bg-white/15 md:block" aria-hidden />
            <span className="flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em]">
              {locales.map((l, i) => (
                <span key={l} className="flex items-center gap-1.5">
                  {i > 0 && <span className="opacity-40">/</span>}
                  <Link
                    href={localePath(l, "home")}
                    hrefLang={l}
                    className={l === locale ? "text-lime" : "transition-colors hover:text-bone"}
                  >
                    {l.toUpperCase()}
                  </Link>
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="overflow-hidden border-t border-white/[0.05]" aria-hidden>
        <div className="shell">
          <Wordmark className="w-full py-6 text-bone opacity-[0.08]" />
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-5 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-muted">
        {title}
      </h2>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="inline-block text-[0.88rem] text-bone-dim/65 transition-colors hover:text-lime"
      >
        {children}
      </Link>
    </li>
  );
}
