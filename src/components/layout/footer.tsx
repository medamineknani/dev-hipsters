import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { navigation, site, socials, legalLinks, whatsappUrl, defaultWhatsappMessage } from "@/content/site";
import { divisions } from "@/content/services";

export function Footer() {
  const year = new Date().getFullYear();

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
            <Link href="/" aria-label="Dev Hipsters — accueil">
              <Logo />
            </Link>
            <p className="mt-6 text-[0.9rem] leading-relaxed text-bone-dim/65">
              {site.shortDescription}
            </p>
            <a
              href={whatsappUrl(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border-b border-lime/40 pb-1 font-display text-[0.7rem] uppercase tracking-[0.16em] text-lime transition-colors hover:border-lime"
            >
              Discuter sur WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>

          <FooterColumn title="Navigation">
            {navigation.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
            <FooterLink href="/expertises">Toutes les expertises</FooterLink>
          </FooterColumn>

          <FooterColumn title="Expertises">
            {divisions.map((d) => (
              <FooterLink key={d.slug} href={d.href}>
                {d.shortTitle}
              </FooterLink>
            ))}
            <FooterLink href="/expertises">Transformation digitale</FooterLink>
          </FooterColumn>

          <FooterColumn title="Contact">
            <li className="flex gap-3 text-[0.88rem] leading-relaxed text-bone-dim/65">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
              <span>{site.address}</span>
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
              {site.hours}
            </li>
          </FooterColumn>
        </div>

        {/* Socials */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.07] py-6">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted">
            Suivez-nous
          </span>
          {socials.map((s) => (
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
          <p>© {year} Dev Hipsters. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-bone">
                {l.label}
              </Link>
            ))}
            <span className="hidden h-3 w-px bg-white/15 md:block" aria-hidden />
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em]">
              Sousse · Tunisie
            </span>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div className="overflow-hidden border-t border-white/[0.05]" aria-hidden>
        <div className="shell">
          <span className="block select-none whitespace-nowrap py-2 text-[clamp(3rem,17vw,14rem)] font-display font-medium uppercase leading-[0.78] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(244,242,236,0.10)]">
            Dev Hipsters
          </span>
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
