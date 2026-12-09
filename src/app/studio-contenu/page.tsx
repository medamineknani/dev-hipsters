import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureList, type Feature } from "@/components/sections/feature-list";
import { SplitStatement } from "@/components/sections/split-statement";
import { CtaBand } from "@/components/sections/cta-band";
import { Reveal } from "@/components/ui/reveal";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { site } from "@/content/site";
import { Circle } from "lucide-react";

export const metadata: Metadata = {
  title: "Studio de contenu & production vidéo à Sousse",
  description:
    "Production vidéo, formats courts, UGC, photo produit et personal branding : Dev Hipsters prépare un studio de contenu dédié aux professionnels et aux marques à Sousse, Tunisie.",
  alternates: { canonical: "/studio-contenu" },
  openGraph: {
    title: "Studio de contenu & production vidéo — Dev Hipsters",
    description:
      "Un studio de production en préparation à Sousse : vidéo, formats courts, UGC, photo produit et personal branding.",
    url: `${site.url}/studio-contenu`,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Dev Hipsters — agence digitale à Sousse, Tunisie" }],
  },
};

const services: Feature[] = [
  {
    title: "Tournage vidéo professionnel",
    text: "Captation multi-caméras, éclairage maîtrisé, son propre. Nous produisons des images qui tiennent la comparaison avec les standards internationaux.",
    detail: ["Multi-cam", "Studio", "Extérieur"],
  },
  {
    title: "Contenus courts",
    text: "Reels, TikTok, Shorts : des formats pensés pour l'algorithme et pour l'humain. Accroche immédiate, rythme maîtrisé, sous-titres et déclinaisons incluses.",
    detail: ["Reels", "TikTok", "Shorts"],
  },
  {
    title: "Production UGC",
    text: "Des contenus au style authentique qui s'intègrent naturellement dans votre communication — sans l'effet publicité trop lissée.",
    detail: ["Témoignage", "Démo", "Lifestyle"],
  },
  {
    title: "Films corporate & promotionnels",
    text: "Films de présentation, vidéos institutionnelles, contenus de lancement. Un récit, une direction artistique, une exécution soignée.",
    detail: ["Film de marque", "Institutionnel", "Lancement"],
  },
  {
    title: "Photo & vidéo produit",
    text: "Packshots, mises en situation, vidéos produit pour e-commerce. Des visuels qui rendent le produit désirable et facilitent la décision d'achat.",
    detail: ["Packshot", "Lifestyle", "E-commerce"],
  },
  {
    title: "Personal branding",
    text: "Pour les dirigeants, consultants et entrepreneurs : une image cohérente, des contenus réguliers, une présence qui inspire confiance.",
    detail: ["Dirigeants", "Consultants", "Experts"],
  },
  {
    title: "Interviews & podcast",
    text: "Captation à plusieurs caméras, prise de son dédiée, découpe de formats verticaux pour les réseaux. Un seul tournage, plusieurs contenus.",
    detail: ["Multi-cam", "Audio pro", "Clips"],
  },
  {
    title: "Montage & post-production",
    text: "Étalonnage, montage, sous-titrage, habillage. Nous livrons des fichiers prêts à diffuser, adaptés à chaque plateforme.",
    detail: ["Étalonnage", "Sous-titres", "Formats"],
  },
  {
    title: "Motion design & narration",
    text: "Animations graphiques, titrages et séquences explicatives pour rendre un message complexe immédiatement lisible.",
    detail: ["Motion", "Titrage", "Explicatif"],
  },
];

const roadmap = [
  {
    step: "01",
    title: "Concept & direction",
    text: "Compréhension de la marque, intentions, références et script. On définit ce que l'image doit dire avant de la tourner.",
  },
  {
    step: "02",
    title: "Pré-production",
    text: "Repérages, découpage, casting si nécessaire, plan de tournage et logistique. Rien n'est improvisé le jour J.",
  },
  {
    step: "03",
    title: "Tournage",
    text: "Équipe, matériel et lumière réunis. Un plateau organisé qui respecte le planning et le budget convenus.",
  },
  {
    step: "04",
    title: "Post-production",
    text: "Montage, étalonnage, son, habillage et déclinaisons. Livraison prête à publier, format par format.",
  },
];

export default function StudioPage() {
  return (
    <>
      <PageHero
        eyebrow="Studio de contenu"
        index="03"
        breadcrumb={[
          { label: "Accueil", href: "/" },
          { label: "Expertises", href: "/expertises" },
          { label: "Studio de contenu" },
        ]}
        title={["YOUR IDEAS.", "OUR STUDIO.", "CONTENT THAT CONNECTS."]}
        accent="Votre histoire mérite mieux qu'un contenu générique."
        intro="Nous préparons un studio de production dédié aux professionnels, entrepreneurs et marques : un espace conçu pour créer des contenus qui portent une intention, du concept initial à la livraison finale."
        image="/images/studio-hero.jpg"
        imageAlt="Studio de production en préparation avec cyclorama noir, projecteurs et filet lumineux vert acide"
        meta={[
          { label: "Statut du studio", value: "En préparation" },
          { label: "Demandes", value: "Ouvertes" },
          { label: "Basé à", value: "Sousse, Tunisie" },
        ]}
      >
        {/* Status notice — honest about the studio stage */}
        <Reveal>
          <div className="flex flex-col gap-4 border border-lime/25 bg-lime/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3.5">
              <Circle className="mt-1 h-2.5 w-2.5 shrink-0 animate-pulse-dot fill-lime text-lime" aria-hidden />
              <div>
                <p className="font-display text-[0.8rem] uppercase tracking-[0.12em] text-lime">
                  Studio en cours de préparation
                </p>
                <p className="mt-1.5 max-w-2xl text-[0.88rem] leading-relaxed text-bone-dim/70">
                  Le studio physique ouvre prochainement à Sousse. Les demandes de
                  production et les réservations de sessions sont d'ores et déjà
                  possibles — nous planifions les projets en amont de l'ouverture.
                </p>
              </div>
            </div>
            <a
              href="/contact?service=studio"
              className="btn btn-ghost shrink-0 !border-lime/40 !px-5 !py-3 !text-lime"
            >
              <span>Réserver une session</span>
            </a>
          </div>
        </Reveal>
      </PageHero>

      {/* Concept */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-1.5 w-1.5 bg-lime" aria-hidden />
                <span className="eyebrow">Le concept</span>
              </div>
              <h2 className="display text-display-md text-bone">
                Un lieu pensé
                <br />
                <span className="text-outline">pour l'image.</span>
              </h2>
            </div>

            <div className="flex flex-col gap-6">
              <Reveal>
                <p className="text-[1.02rem] leading-relaxed text-bone-dim/75">
                  Un studio de contenu n'est pas une salle avec une caméra. C'est un
                  environnement contrôlé où la lumière, le son et la direction
                  artistique servent un message unique. C'est ce que nous construisons
                  à Sousse.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-[0.96rem] leading-relaxed text-bone-dim/60">
                  Le Studio Dev Hipsters réunira un plateau modulable, un espace fond
                  neutre, un coin dédié aux produits et une régie de post-production.
                  L'objectif : permettre aux marques et aux professionnels de la région
                  de produire des contenus de qualité sans dépendre de l'étranger.
                </p>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-2 grid grid-cols-2 gap-px bg-white/[0.08] sm:grid-cols-4">
                  {["Plateau modulable", "Fond neutre", "Coin produit", "Régie post-prod"].map(
                    (item) => (
                      <div key={item} className="bg-ink px-4 py-5">
                        <span className="font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.14em] text-bone/70">
                          {item}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Two-image composition */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
                <Image
                  src="/images/svc-studio.jpg"
                  alt="Caméra de cinéma sur trépied en silhouette, éclairée par une lumière verte acide dans un studio sombre"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-800">
                <Image
                  src="/images/studio-hero.jpg"
                  alt="Plateau de studio vide éclairé par des projecteurs et un filet lumineux vert"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink-950/80 to-transparent p-5">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-bone/70">
                    Plateau — ouverture prochaine
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Services de production"
            title={
              <>
                Du concept
                <br />
                <span className="text-lime">à la livraison finale.</span>
              </>
            }
            intro="Une chaîne de production complète, mobilisable en partie ou dans son intégralité."
            className="mb-14"
          />
          <FeatureList items={services} columns={3} />
        </div>
      </section>

      {/* Production flow */}
      <section className="border-t border-white/[0.08] py-section">
        <div className="shell">
          <SectionHeading
            eyebrow="Déroulé d'une production"
            title="Quatre temps, un résultat maîtrisé."
            className="mb-12"
          />
          <ol className="grid border-t border-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.07} as="li">
                <div className="relative h-full border-b border-white/[0.08] py-8 md:border-r md:pr-6 lg:pl-6 lg:first:pl-0">
                  <span className="font-mono text-[0.58rem] tracking-[0.2em] text-lime">
                    {s.step}
                  </span>
                  <h3 className="mt-4 font-display text-[1.05rem] uppercase text-bone">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-bone-dim/60">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <SplitStatement
        label="Notre approche du contenu"
        lines={["UNE IMAGE N'EST PAS", "UN DÉCOR. C'EST", "UN ARGUMENT."]}
        text="Chaque plan doit servir une intention. Nous ne produisons pas de la vidéo pour remplir un calendrier éditorial — nous produisons les images qui font comprendre qui vous êtes et pourquoi vous méritez la confiance."
        footnote="Concept · Production · Post-production"
      />

      <CtaBand
        title={["PRÉPARONS VOTRE", "PROCHAINE", "PRODUCTION."]}
        text="Parlez-nous de votre projet vidéo ou photo. Nous vous proposons un format adapté à votre objectif, votre calendrier et votre budget — même avant l'ouverture officielle du studio."
        primaryLabel="Réserver une session"
        eyebrow="Demande de booking"
        image="/images/studio-hero.jpg"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Accueil", path: "/" },
              { name: "Expertises", path: "/expertises" },
              { name: "Studio de contenu", path: "/studio-contenu" },
            ]),
            serviceSchema({
              name: "Studio de contenu & production vidéo",
              description:
                "Production vidéo, formats courts, UGC, photographie produit et personal branding. Studio en préparation à Sousse, Tunisie.",
              path: "/studio-contenu",
            }),
          ]),
        }}
      />
    </>
  );
}
