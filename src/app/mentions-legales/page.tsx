import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site devhipsters.tn — éditeur, hébergement et propriété intellectuelle.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: true },
};

const blocks = [
  {
    title: "Éditeur du site",
    body: [
      `Le site devhipsters.tn est édité par ${site.legalName}, société de droit tunisien dont le siège est situé à ${site.address}.`,
      `Directeur de la publication : ${site.managingDirector}.`,
      `Contact : ${site.email} — ${site.phone}.`,
    ],
  },
  {
    title: "Hébergement",
    body: [
      "Le site est hébergé par un prestataire d'hébergement web professionnel. Les coordonnées complètes de l'hébergeur peuvent être obtenues sur simple demande à l'adresse de contact indiquée ci-dessus.",
    ],
  },
  {
    title: "Propriété intellectuelle",
    body: [
      "L'ensemble des contenus présents sur ce site (textes, visuels, identité graphique, code source, structure) est la propriété exclusive de Dev Hipsters, sauf mention contraire.",
      "Toute reproduction, représentation, modification ou exploitation, totale ou partielle, sans autorisation écrite préalable est interdite.",
    ],
  },
  {
    title: "Responsabilité",
    body: [
      "Dev Hipsters s'efforce d'assurer l'exactitude des informations diffusées sur ce site. Des erreurs ou omissions peuvent toutefois survenir. Les informations sont fournies à titre indicatif et ne constituent pas un engagement contractuel.",
      "Les liens vers des sites tiers ne sauraient engager la responsabilité de Dev Hipsters quant à leur contenu.",
    ],
  },
  {
    title: "Référencement et contenus en cours",
    body: [
      "Certaines sections du site présentent des projets à venir, des emplacements réservés ou un studio en cours de préparation. Ces mentions sont explicitement identifiées et ne constituent pas une offre commerciale ferme.",
    ],
  },
  {
    title: "Droit applicable",
    body: [
      "Le présent site est soumis au droit tunisien. Tout litige relatif à son utilisation relève des juridictions compétentes de Sousse, Tunisie.",
    ],
  },
];

export default function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Informations légales"
        breadcrumb={[{ label: "Accueil", href: "/" }, { label: "Mentions légales" }]}
        title={["MENTIONS", "LÉGALES"]}
        intro="Informations relatives à l'éditeur et à l'exploitation du site devhipsters.tn."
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
              Dernière mise à jour : décembre 2026
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
