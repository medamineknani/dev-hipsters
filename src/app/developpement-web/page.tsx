import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureList, type Feature } from "@/components/sections/feature-list";
import { SplitStatement } from "@/components/sections/split-statement";
import { ApproachSection } from "@/components/sections/approach-section";
import { TechStrip } from "@/components/sections/tech-strip";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Développement web & transformation digitale en Tunisie",
  description:
    "Sites corporate, e-commerce, applications web sur mesure et digitalisation des processus métier. Dev Hipsters conçoit des solutions digitales adaptées aux entreprises tunisiennes, depuis Sousse.",
  alternates: { canonical: "/developpement-web" },
  openGraph: {
    title: "Développement web & transformation digitale — Dev Hipsters",
    description:
      "Sites, boutiques en ligne, plateformes métier et digitalisation des processus : des outils numériques pensés pour votre réalité opérationnelle.",
    url: `${site.url}/developpement-web`,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Dev Hipsters — agence digitale à Sousse, Tunisie" }],
  },
};

const offerings: Feature[] = [
  {
    title: "Sites corporate & vitrines",
    text: "Une présence en ligne qui reflète votre niveau d'exigence. Architecture claire, contenus structurés, performance et référencement pensés dès la conception.",
    detail: ["Institutionnel", "B2B", "Vitrine évolutive"],
  },
  {
    title: "E-commerce & boutiques en ligne",
    text: "Des parcours d'achat fluides, une gestion de catalogue maîtrisée, des paiements adaptés au marché tunisien et un back-office que vos équipes utilisent vraiment.",
    detail: ["Catalogue", "Paiement", "Logistique"],
  },
  {
    title: "Applications web sur mesure",
    text: "Quand aucun outil du marché ne correspond à votre fonctionnement, nous développons la plateforme qui épouse vos flux : espace client, portail interne, outil métier.",
    detail: ["Espaces clients", "Portails", "Dashboards"],
  },
  {
    title: "Transformation digitale industrielle",
    text: "Nous accompagnons les entreprises industrielles dans la numérisation de leurs opérations : suivi de production, gestion documentaire, traçabilité, reporting.",
    detail: ["Production", "Qualité", "Traçabilité"],
  },
  {
    title: "Digitalisation des processus",
    text: "Fin des tableurs partagés et des validations par email. Nous modélisons vos processus puis les outillons pour réduire les frictions et les erreurs.",
    detail: ["Workflows", "Validation", "Automatisation"],
  },
  {
    title: "Intégration d'outils & systèmes",
    text: "CRM, ERP, facturation, messagerie, paiement : nous connectons vos outils existants pour que la donnée circule au lieu d'être ressaisie.",
    detail: ["API", "ERP / CRM", "Synchronisation"],
  },
];

const methodology = [
  {
    phase: "Cadrage",
    title: "Comprendre avant de proposer",
    text: "Ateliers avec vos équipes, audit de l'existant, cartographie des besoins. Nous formalisons un périmètre écrit avant la moindre ligne de code.",
  },
  {
    phase: "Conception",
    title: "Designer l'outil, pas seulement l'écran",
    text: "Arborescence, parcours utilisateurs, maquettes, prototype. Chaque décision est validée — vous voyez le produit avant qu'il soit construit.",
  },
  {
    phase: "Développement",
    title: "Construire par itérations",
    text: "Développement par blocs fonctionnels, environnements de préproduction, démonstrations régulières. Pas de surprise à la livraison.",
  },
  {
    phase: "Lancement & suivi",
    title: "Livrer, puis accompagner",
    text: "Mise en production, formation de vos équipes, suivi technique et évolutions. Un site ou une plateforme se maintient dans le temps.",
  },
];

const technologies = [
  { name: "Next.js", note: "Applications web performantes" },
  { name: "React", note: "Interfaces sur mesure" },
  { name: "TypeScript", note: "Code maintenable" },
  { name: "Node.js", note: "APIs & services" },
  { name: "WordPress", note: "Sites éditables" },
  { name: "Shopify", note: "Commerce rapide à lancer" },
  { name: "WooCommerce", note: "E-commerce maîtrisé" },
  { name: "PostgreSQL", note: "Données structurées" },
  { name: "Tailwind CSS", note: "Design system cohérent" },
  { name: "Vercel", note: "Hébergement & CI/CD" },
  { name: "Stripe", note: "Paiement en ligne" },
  { name: "API & Webhooks", note: "Intégrations système" },
];

export default function DeveloppementWebPage() {
  return (
    <>
      <PageHero
        eyebrow="Technologie"
        index="01"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Expertises", href: "/expertises" },
          { label: "Développement web" },
        ]}
        title={["DÉVELOPPEMENT WEB", "& TRANSFORMATION", "DIGITALE"]}
        accent="Nous ne livrons pas des sites. Nous construisons des outils."
        intro="Sites corporate, boutiques en ligne, applications métier : chaque solution est conçue à partir de vos contraintes réelles. Pas de modèle préfabriqué, pas de fonctionnalité décorative — un outil qui sert votre activité au quotidien."
        image="/images/svc-web.jpg"
        imageAlt="Panneaux de verre gravés de circuits lumineux traversés par une lumière verte acide"
        meta={[
          { label: "Basés à", value: "Sousse, Tunisie" },
          { label: "Interlocuteur", value: "Unique" },
          { label: "Suivi", value: "Après livraison" },
        ]}
      />

      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Ce que nous construisons"
            title={
              <>
                Des outils numériques
                <br />
                <span className="text-outline">pensés pour votre métier.</span>
              </>
            }
            intro="Six familles de solutions, une même exigence : que l'outil s'adapte à votre organisation, et non l'inverse."
            className="mb-14"
          />
          <FeatureList items={offerings} columns={2} />
        </div>
      </section>

      <SplitStatement
        label="Notre conviction"
        lines={["UN SITE EST UN OUTIL.", "PAS UNE BROCHURE."]}
        text="Un site doit réduire le travail de vos équipes, raccourcir vos cycles de vente ou vous faire gagner en visibilité. Si une fonctionnalité ne produit aucun de ces effets, elle n'a pas sa place dans le projet."
        footnote="Conception orientée usage · Sousse, Tunisie"
      />

      {/* Methodology */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Méthode de développement"
            title={
              <>
                Un projet cadré.
                <br />
                <span className="text-lime">Un livrable attendu.</span>
              </>
            }
            intro="Quatre phases, des points de validation à chaque étape, et un périmètre écrit dès le départ. C'est ce qui évite les dérives de délai et de budget."
            className="mb-14"
          />
          <ol className="grid border-t border-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
            {methodology.map((step, i) => (
              <Reveal key={step.phase} delay={i * 0.07} as="li">
                <div className="group relative h-full border-b border-white/[0.08] py-8 md:border-r md:pr-6 lg:py-9 lg:pl-6 lg:first:pl-0">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-lime">
                    {String(i + 1).padStart(2, "0")} / {step.phase}
                  </span>
                  <h3 className="mt-4 font-display text-[1.05rem] uppercase leading-snug text-bone">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-bone-dim/60">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Technologies & expertise technique"
            title="Une stack choisie, jamais subie."
            intro="Nous sélectionnons les technologies selon vos besoins réels : rapidité de mise en œuvre, coût de maintenance, compétences disponibles en interne, capacité d'évolution."
            className="mb-12"
          />
          <TechStrip label="Stack & outils" items={technologies} />
        </div>
      </section>

      <ApproachSection compact />

      <CtaBand
        title={["UN PROJET WEB", "À CADRER ?"]}
        text="Un site à refondre, une boutique à lancer, un process à digitaliser ? Parlez-nous de votre contexte en quelques lignes — nous identifions ensemble le point de départ le plus utile."
        primaryLabel="Discuter de mon projet web"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Accueil", path: "/" },
              { name: "Expertises", path: "/expertises" },
              { name: "Développement web", path: "/developpement-web" },
            ]),
            serviceSchema({
              name: "Développement web & transformation digitale",
              description:
                "Création de sites corporate, e-commerce, applications web sur mesure et digitalisation des processus métier en Tunisie.",
              path: "/developpement-web",
            }),
          ]),
        }}
      />
    </>
  );
}
