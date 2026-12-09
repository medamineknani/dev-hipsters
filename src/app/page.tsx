import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home-hero";
import { DivisionBlock } from "@/components/sections/division-block";
import { ApproachSection } from "@/components/sections/approach-section";
import { ValuesGrid } from "@/components/sections/values-grid";
import { StudioTeaser } from "@/components/sections/studio-teaser";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { CtaBand } from "@/components/sections/cta-band";
import { Marquee } from "@/components/ui/atmosphere";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { divisions } from "@/content/services";

export const metadata: Metadata = {
  title: "Agence digitale à Sousse, Tunisie — Développement web, marketing & contenu",
  description:
    "Dev Hipsters accompagne les entreprises tunisiennes en développement web, transformation digitale, marketing digital et production de contenu. Un seul partenaire, trois expertises.",
  alternates: { canonical: "/" },
};

const marqueeItems = [
  "Développement web",
  "Transformation digitale",
  "E-commerce",
  "Stratégie marketing",
  "Social media",
  "Production vidéo",
  "Contenu de marque",
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* ── Introduction ── */}
      <section className="relative overflow-hidden border-t border-white/[0.08] py-section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
                <span className="eyebrow">L'agence</span>
              </div>
              <SectionHeading
                eyebrow=""
                title={
                  <>
                    Plus qu'une agence digitale.
                    <br />
                    <span className="text-lime">Votre partenaire de croissance.</span>
                  </>
                }
              />
            </div>

            <Reveal delay={0.1} className="flex flex-col gap-6 lg:pt-16">
              <p className="text-[1.05rem] leading-relaxed text-bone-dim/75">
                Dev Hipsters réunit trois disciplines — la technologie, la stratégie et
                la création — dans une même structure, à Sousse. Cette proximité nous
                permet de penser un projet dans son ensemble plutôt que de le découper
                en prestations isolées.
              </p>
              <p className="text-[0.98rem] leading-relaxed text-bone-dim/60">
                Nous travaillons avec des entreprises qui veulent avancer : structurer
                leur présence en ligne, digitaliser leurs opérations, ou donner à leur
                marque une expression visuelle à la hauteur de ce qu'elles construisent.
              </p>
              <div className="mt-2 flex flex-wrap gap-8 border-t border-white/[0.08] pt-6">
                <div>
                  <span className="block font-display text-[2rem] leading-none text-bone">
                    03
                  </span>
                  <span className="mt-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
                    Domaines d'expertise
                  </span>
                </div>
                <div>
                  <span className="block font-display text-[2rem] leading-none text-bone">
                    Sousse
                  </span>
                  <span className="mt-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
                    Tunisie
                  </span>
                </div>
                <div>
                  <span className="block font-display text-[2rem] leading-none text-bone">
                    01
                  </span>
                  <span className="mt-1.5 block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">
                    Interlocuteur unique
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee items={marqueeItems} />

      {/* ── Services ── */}
      <section id="expertises" aria-labelledby="expertises-title">
        <div className="shell pt-section">
          <SectionHeading
            id="expertises-title"
            eyebrow="03 domaines, une seule équipe"
            title={
              <>
                Nos expertises
                <br />
                <span className="text-outline">au service de votre croissance.</span>
              </>
            }
            intro="Trois divisions complémentaires, conçues pour fonctionner ensemble. Vous pouvez n'en activer qu'une — ou nous confier la chaîne complète."
            action={{ label: "Vue d'ensemble", href: "/expertises" }}
          />
        </div>

        {divisions.map((division, i) => (
          <DivisionBlock key={division.slug} division={division} index={i} />
        ))}
      </section>

      {/* ── Why Dev Hipsters ── */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Pourquoi Dev Hipsters"
            title={
              <>
                Un partenaire.
                <br />
                Trois expertises.
                <br />
                <span className="text-lime">Des possibilités sans limite.</span>
              </>
            }
            intro="Nous ne cherchons pas à cocher toutes les cases d'un catalogue de prestations. Nous cherchons la combinaison qui fera réellement bouger votre entreprise."
            className="mb-14"
          />
          <ValuesGrid columns={2} />
        </div>
      </section>

      <ApproachSection />

      <StudioTeaser />

      <PortfolioSection />

      <CtaBand
        title={["LET'S BUILD", "SOMETHING GREAT", "TOGETHER."]}
        primaryLabel="Démarrer un projet"
        image="/images/about.jpg"
      />
    </>
  );
}
