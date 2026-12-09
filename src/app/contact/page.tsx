import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone, UserRound } from "lucide-react";
import { Atmosphere } from "@/components/ui/atmosphere";
import { HeroWords, Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import { breadcrumbSchema } from "@/lib/schema";
import { defaultWhatsappMessage, site, whatsappUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact — Parlons de votre projet",
  description:
    "Contactez Dev Hipsters à Sousse, Tunisie : +216 52 777 819, contact@devhipsters.tn. Téléphone, email, WhatsApp ou formulaire — nous répondons sous 1 à 2 jours ouvrés.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Dev Hipsters",
    description:
      "Discutons de votre projet digital. Téléphone, email, WhatsApp ou formulaire de contact.",
    url: `${site.url}/contact`,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Contact — Dev Hipsters" }],
  },
};

const channels = [
  {
    icon: Phone,
    label: "Téléphone",
    value: site.phone,
    href: `tel:${site.phoneHref}`,
    hint: "Lun – Ven, 09h00 – 18h00",
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    hint: "Réponse sous 1 à 2 jours ouvrés",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Discuter maintenant",
    href: whatsappUrl(defaultWhatsappMessage),
    hint: "Le plus rapide pour une question",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ── Heading + channels ── */}
      <section className="relative overflow-hidden bg-ink pb-14 pt-[6.5rem] md:pt-32">
        <Atmosphere grid={false} />

        <div className="shell relative">
          <nav aria-label="Fil d'Ariane">
            <ol className="flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
              <li>
                <a href="/" className="transition-colors hover:text-lime">
                  Accueil
                </a>
              </li>
              <li aria-hidden className="opacity-40">/</li>
              <li>
                <span aria-current="page" className="text-bone/70">
                  Contact
                </span>
              </li>
            </ol>
          </nav>

          <div className="mt-8 flex items-center gap-3 border-b border-white/[0.09] pb-5">
            <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
            <span className="eyebrow">Contact</span>
          </div>

          <div className="grid gap-10 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-14">
            <div>
              <HeroWords
                lines={["PARLONS DE", "VOTRE PROJET."]}
                className="display text-display-lg text-bone"
                delay={0.08}
              />
              <Reveal delay={0.3}>
                <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-bone-dim/70">
                  Un site à refondre, une campagne à structurer, un contenu à produire ?
                  Décrivez-nous votre contexte. Nous revenons vers vous avec une première
                  lecture du besoin — sans engagement.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="lg:pt-3">
              <div className="grid gap-px bg-white/[0.08]">
                {channels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    {...(c.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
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
                  Formulaire de contact
                </h2>
              </div>
              <Suspense
                fallback={
                  <div className="h-[36rem] animate-pulse border border-white/[0.08] bg-ink-900/40" />
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Side info */}
            <aside className="flex flex-col gap-8 lg:border-l lg:border-white/[0.08] lg:pl-10">
              <div>
                <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-muted">
                  Coordonnées
                </h2>
                <dl className="mt-5 flex flex-col gap-5">
                  <div className="flex gap-3">
                    <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
                    <div>
                      <dt className="text-[0.72rem] text-muted">Société</dt>
                      <dd className="mt-0.5 text-[0.9rem] text-bone/85">
                        Dev Hipsters
                        <span className="mt-0.5 block text-[0.82rem] text-bone-dim/60">
                          Direction : {site.managingDirector}
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
                    <div>
                      <dt className="text-[0.72rem] text-muted">Adresse</dt>
                      <dd className="mt-0.5 text-[0.9rem] text-bone/85">
                        Sousse, Tunisie
                        <span className="mt-0.5 block text-[0.8rem] text-bone-dim/55">
                          Sur rendez-vous
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime/70" aria-hidden />
                    <div>
                      <dt className="text-[0.72rem] text-muted">Téléphone</dt>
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
                      <dt className="text-[0.72rem] text-muted">Email</dt>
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
                      <dt className="text-[0.72rem] text-muted">Horaires</dt>
                      <dd className="mt-0.5 text-[0.9rem] text-bone/85">{site.hours}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="border border-white/[0.08] bg-ink-900/40 p-5">
                <p className="font-display text-[0.78rem] uppercase tracking-[0.12em] text-lime">
                  Vous préférez discuter ?
                </p>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-bone-dim/60">
                  Une question rapide se règle souvent mieux de vive voix. Écrivez-nous
                  sur WhatsApp, nous répondons pendant les heures ouvrées.
                </p>
                <a
                  href={whatsappUrl(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost mt-4 w-full !px-4 !py-3"
                >
                  <span>Ouvrir WhatsApp</span>
                </a>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <h2 className="font-mono text-[0.58rem] uppercase tracking-[0.22em] text-muted">
                  Ce qui se passe ensuite
                </h2>
                <ol className="mt-4 flex flex-col gap-3.5">
                  {[
                    "Nous lisons votre demande personnellement.",
                    "Nous revenons vers vous sous 1 à 2 jours ouvrés.",
                    "Si pertinent, nous planifions un premier échange.",
                  ].map((step, i) => (
                    <li key={step} className="flex gap-3 text-[0.84rem] leading-relaxed text-bone-dim/60">
                      <span className="font-mono text-[0.6rem] text-lime">
                        0{i + 1}
                      </span>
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
              { name: "Accueil", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ]),
        }}
      />
    </>
  );
}
