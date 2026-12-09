import type { Metadata } from "next";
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
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "L'agence — Technologie et créativité, à Sousse",
  description:
    "Dev Hipsters est une société digitale pluridisciplinaire basée à Sousse, Tunisie, dirigée par Mohamed Amine Knani. Technologie, stratégie et création réunies sous un même toit.",
  alternates: { canonical: "/a-propos" },
  openGraph: {
    title: "L'agence Dev Hipsters — Technologie et créativité",
    description:
      "Une société digitale pluridisciplinaire basée à Sousse, Tunisie. Développement, marketing et production de contenu.",
    url: `${site.url}/a-propos`,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Dev Hipsters — agence digitale à Sousse, Tunisie" }],
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="L'agence"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Agence" },
        ]}
        title={["TECHNOLOGY", "MEETS", "CREATIVITY."]}
        accent="Une société digitale, pas un catalogue de prestations."
        intro="Dev Hipsters est une société digitale pluridisciplinaire basée à Sousse, en Tunisie. Nous réunissons le développement, la stratégie marketing et la production de contenu dans une même structure, pour accompagner les entreprises qui veulent évoluer concrètement."
        image="/images/about.jpg"
        imageAlt="Intérieur d'atelier sombre et minimaliste éclairé par une longue lampe vert acide"
        meta={[
          { label: "Basés à", value: "Sousse, Tunisie" },
          { label: "Direction", value: "M. A. Knani" },
          { label: "Domaines", value: "Web · Marketing · Studio" },
        ]}
      />

      {/* Philosophy */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
                <span className="eyebrow">Notre philosophie</span>
              </div>
              <h2 className="display text-display-md text-bone">
                La technique
                <br />
                au service
                <br />
                <span className="text-lime">du sens.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-6 lg:pt-4">
              <Reveal>
                <p className="text-[1.05rem] leading-relaxed text-bone-dim/75">
                  Nous avons créé Dev Hipsters avec une idée simple : les entreprises
                  n'ont pas besoin de plus de prestataires, elles ont besoin de moins
                  d'intermédiaires et de plus de cohérence. Un site, une campagne et une
                  vidéo de marque qui se contredisent produisent moins qu'un seul
                  dispositif bien pensé.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-[0.98rem] leading-relaxed text-bone-dim/60">
                  C'est pourquoi nous avons réuni trois métiers qui, ailleurs, vivent
                  séparés. Le développeur comprend les contraintes du marketeur. Le
                  créatif connaît les formats que la plateforme récompense. Et le
                  stratège sait ce que le code permet de mesurer.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="text-[0.98rem] leading-relaxed text-bone-dim/60">
                  Nous travaillons avec exigence, sans jargon inutile, et avec une
                  obsession : que chaque livrable serve réellement votre activité.
                  Sousse est notre base — notre terrain d'action s'étend à toute la
                  Tunisie et au-delà.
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
                  {/* Portrait placeholder — replace with a real photograph */}
                  <div className="absolute inset-0 bg-grid-fine opacity-40" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(201,250,69,0.16),transparent_65%)]" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <span className="font-display text-[clamp(3.5rem,10vw,6rem)] uppercase leading-none text-transparent [-webkit-text-stroke:1px_rgba(244,242,236,0.22)]">
                      MAK
                    </span>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-muted">
                      Portrait à venir
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/[0.08] bg-ink-950/70 px-4 py-3 backdrop-blur-sm">
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-bone/60">
                      Sousse, Tunisie
                    </span>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-lime">
                      Direction
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col justify-center">
              <span className="eyebrow">Direction</span>
              <h2 className="mt-4 display text-display-sm text-bone">
                Mohamed Amine Knani
              </h2>
              <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-lime">
                Directeur associé — Dev Hipsters
              </p>

              <p className="mt-7 text-[1rem] leading-relaxed text-bone-dim/70">
                Mohamed Amine Knani dirige Dev Hipsters et porte la vision
                pluridisciplinaire de la société. Son rôle : faire dialoguer les trois
                divisions pour que chaque projet soit pensé comme un ensemble cohérent,
                et non comme une succession de livrables indépendants.
              </p>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-bone-dim/60">
                Il suit personnellement les projets dès la phase de cadrage, arbitre les
                choix techniques et créatifs, et reste l'interlocuteur direct des clients
                tout au long de la collaboration.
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
                  {site.address}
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
            eyebrow="Ce qui nous distingue"
            title={
              <>
                Une méthode,
                <br />
                <span className="text-outline">pas des promesses.</span>
              </>
            }
            className="mb-14"
          />
          <ValuesGrid columns={2} />
        </div>
      </section>

      <SplitStatement
        label="Engagement"
        lines={["NOUS PRÉFÉRONS", "UN PROJET BIEN FAIT", "À DIX PROJETS VITE FAITS."]}
        text="Nous choisissons les collaborations dans lesquelles nous pouvons réellement apporter de la valeur. Cela signifie parfois dire non, proposer un périmètre plus restreint, ou recommander une étape préalable. C'est notre façon de rester un partenaire fiable."
        footnote="Sousse, Tunisie — 35.83° N / 10.64° E"
      />

      <ApproachSection compact />

      <CtaBand
        title={["FAISONS", "CONNAISSANCE."]}
        text="Un projet en tête, une question, ou simplement l'envie de comprendre comment nous travaillons ? Écrivez-nous — nous répondons personnellement."
        primaryLabel="Nous contacter"
        image="/images/about.jpg"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            organizationSchema(),
            breadcrumbSchema([
              { name: "Accueil", path: "/" },
              { name: "Agence", path: "/a-propos" },
            ]),
          ]),
        }}
      />
    </>
  );
}
