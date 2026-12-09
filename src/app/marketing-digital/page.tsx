import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureList, type Feature } from "@/components/sections/feature-list";
import { SplitStatement } from "@/components/sections/split-statement";
import { ApproachSection } from "@/components/sections/approach-section";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Marketing digital & stratégie en Tunisie",
  description:
    "Étude de marché, stratégie marketing, gestion des réseaux sociaux, publicité Meta Ads et Google Ads : Dev Hipsters construit une présence digitale mesurable pour les entreprises tunisiennes.",
  alternates: { canonical: "/marketing-digital" },
  openGraph: {
    title: "Marketing digital & stratégie — Dev Hipsters",
    description:
      "Stratégie, social media et acquisition payante : transformer la visibilité digitale en croissance mesurable.",
    url: `${site.url}/marketing-digital`,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Dev Hipsters — agence digitale à Sousse, Tunisie" }],
  },
};

const offerings: Feature[] = [
  {
    title: "Étude de marché & concurrence",
    text: "Nous analysons votre marché, vos concurrents et leur présence digitale avant de recommander quoi que ce soit. Une stratégie sans diagnostic est une intuition.",
    detail: ["Benchmark", "Positionnement", "Audience"],
  },
  {
    title: "Audit marketing digital",
    text: "Un état des lieux complet de vos canaux : site, réseaux sociaux, publicité, contenu, référencement. Vous obtenez une lecture claire des forces et des angles morts.",
    detail: ["Canaux", "Contenu", "Conversion"],
  },
  {
    title: "Stratégie marketing",
    text: "Objectifs, cibles, messages, canaux et calendrier. Un plan d'action priorisé, réaliste et rattaché à des indicateurs que l'on peut suivre.",
    detail: ["Plan annuel", "Priorisation", "KPI"],
  },
  {
    title: "Réseaux sociaux",
    text: "Animation de vos profils, ligne éditoriale cohérente, community management et production régulière. Une présence qui construit une marque, pas juste un flux.",
    detail: ["Facebook", "Instagram", "LinkedIn", "TikTok"],
  },
  {
    title: "Contenu & planning éditorial",
    text: "Nous définissons les formats, les angles et le rythme de publication. Chaque contenu a un objectif : informer, convaincre ou convertir.",
    detail: ["Ligne édito", "Calendrier", "Réutilisation"],
  },
  {
    title: "Publicité payante",
    text: "Campagnes Meta Ads et Google Ads structurées, ciblées et suivies. Nous optimisons le budget en continu plutôt que de le laisser tourner à vide.",
    detail: ["Meta Ads", "Google Ads", "Retargeting"],
  },
  {
    title: "Suivi & optimisation",
    text: "Tableaux de bord, rapports lisibles, recommandations concrètes. On mesure ce qui compte : coût par lead, taux de conversion, retour sur investissement.",
    detail: ["Reporting", "Tests", "Itération"],
  },
];

const pillars = [
  {
    title: "Stratégie",
    text: "Un cap clair, des priorités assumées et des objectifs chiffrés. Sans cela, chaque action devient une dépense isolée.",
  },
  {
    title: "Cohérence",
    text: "Le même ton, la même qualité, le même rythme sur tous les canaux. La reconnaissance de marque se construit dans la répétition maîtrisée.",
  },
  {
    title: "Créativité",
    text: "Des contenus qui captent l'attention dans un flux saturé. Créatif ne veut pas dire gratuit : chaque idée sert l'objectif.",
  },
  {
    title: "Mesure",
    text: "Des indicateurs définis à l'avance, un suivi régulier, des décisions fondées sur les données plutôt que sur l'impression.",
  },
];

export default function MarketingPage() {
  return (
    <>
      <PageHero
        eyebrow="Croissance"
        index="02"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Expertises", href: "/expertises" },
          { label: "Marketing digital" },
        ]}
        title={["MARKETING DIGITAL", "& STRATÉGIE"]}
        accent="La visibilité sans stratégie ne produit que du bruit."
        intro="Nous aidons les entreprises à construire une présence en ligne cohérente, ancrée dans leur marché et pilotée par la donnée. De l'analyse concurrentielle à l'optimisation des campagnes, chaque décision répond à un objectif business."
        image="/images/svc-marketing.jpg"
        imageAlt="Lignes de données lumineuses vert acide s'élevant en plans successifs sur fond charbon"
        meta={[
          { label: "Approche", value: "Data-driven" },
          { label: "Canaux", value: "Organique + Payant" },
          { label: "Suivi", value: "Reporting régulier" },
        ]}
      />

      {/* Pillars */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Quatre piliers"
            title={
              <>
                Une croissance
                <br />
                <span className="text-outline">qui se pilote.</span>
              </>
            }
            intro="Le marketing digital n'est pas une série d'actions ponctuelles. C'est un système : quatre piliers qui se renforcent mutuellement."
            className="mb-12"
          />
          <div className="grid gap-px bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="group h-full bg-ink px-6 py-8 transition-colors hover:bg-ink-900">
                  <span className="font-mono text-[0.58rem] tracking-[0.2em] text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-[1.2rem] uppercase text-bone transition-colors group-hover:text-lime">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-bone-dim/60">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Nos prestations"
            title={
              <>
                De l'analyse du marché
                <br />
                <span className="text-lime">à l'optimisation des campagnes.</span>
              </>
            }
            intro="Nous pouvons intervenir sur l'ensemble de la chaîne ou uniquement sur le maillon qui vous manque."
            className="mb-14"
          />
          <FeatureList items={offerings} columns={2} />
        </div>
      </section>

      <SplitStatement
        label="Notre exigence"
        lines={["DES RÉSULTATS", "QUI SE MESURENT."]}
        text="Nous définissons avec vous les indicateurs qui comptent avant de lancer quoi que ce soit. Visibilité, trafic, leads, ventes : à chaque objectif correspond une mesure, et à chaque mesure une décision."
        footnote="Stratégie · Contenu · Acquisition · Analyse"
      />

      <ApproachSection compact />

      <CtaBand
        title={["VOTRE PRÉSENCE", "MÉRITE MIEUX", "QU'UN HASARD."]}
        text="Vous souhaitez structurer votre marketing digital, reprendre la main sur vos réseaux sociaux ou rendre vos campagnes rentables ? Commençons par un état des lieux."
        primaryLabel="Demander un audit"
        eyebrow="Parlons stratégie"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Accueil", path: "/" },
              { name: "Expertises", path: "/expertises" },
              { name: "Marketing digital", path: "/marketing-digital" },
            ]),
            serviceSchema({
              name: "Marketing digital & stratégie",
              description:
                "Étude de marché, stratégie marketing, gestion des réseaux sociaux, publicité payante et optimisation des performances en Tunisie.",
              path: "/marketing-digital",
            }),
          ]),
        }}
      />
    </>
  );
}
