import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { DivisionBlock } from "@/components/sections/division-block";
import { ApproachSection } from "@/components/sections/approach-section";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";
import { breadcrumbSchema } from "@/lib/schema";
import { divisions } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Nos expertises — Web, marketing et studio de contenu",
  description:
    "Trois divisions complémentaires : développement web et transformation digitale, marketing digital et stratégie, studio de contenu. Découvrez les expertises de Dev Hipsters à Sousse.",
  alternates: { canonical: "/expertises" },
  openGraph: {
    title: "Expertises — Dev Hipsters",
    description:
      "Développement web, marketing digital et production de contenu : trois expertises, un seul partenaire.",
    url: `${site.url}/expertises`,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Expertises Dev Hipsters" }],
  },
};

export default function ExpertisesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos expertises"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Expertises" },
        ]}
        title={["TROIS MÉTIERS.", "UNE SEULE", "ÉQUIPE."]}
        accent="Choisissez une expertise — ou combinez-les."
        intro="Développement web, marketing digital et production de contenu. Chaque division fonctionne de manière autonome, mais leur combinaison produit des résultats qu'aucune ne pourrait atteindre seule."
        compact
      />

      <section className="pt-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Vue d'ensemble"
            title={
              <>
                Ce que nous
                <br />
                <span className="text-outline">savons faire.</span>
              </>
            }
            intro="Parcourez les trois domaines ci-dessous pour comprendre concrètement le périmètre de chaque expertise."
          />
        </div>
      </section>

      {divisions.map((division, i) => (
        <DivisionBlock key={division.slug} division={division} index={i} />
      ))}

      <ApproachSection compact />

      <CtaBand
        title={["VOUS NE SAVEZ PAS", "OÙ COMMENCER ?", "C'EST NORMAL."]}
        text="Décrivez votre situation en quelques lignes. Nous vous indiquons quelle expertise activer en premier — et ce qui peut attendre."
        primaryLabel="Poser ma question"
        eyebrow="Orientation"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Accueil", path: "/" },
              { name: "Expertises", path: "/expertises" },
            ]),
          ]),
        }}
      />
    </>
  );
}
