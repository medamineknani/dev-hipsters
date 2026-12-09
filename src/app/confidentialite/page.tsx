import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment Dev Hipsters collecte, utilise et protège les données transmises via son site web.",
  alternates: { canonical: "/confidentialite" },
  robots: { index: false, follow: true },
};

const blocks = [
  {
    title: "Données collectées",
    body: [
      "Le formulaire de contact collecte uniquement les informations que vous choisissez de nous transmettre : nom, société (facultatif), adresse email, numéro de téléphone, service concerné, budget indicatif (facultatif) et description du projet.",
      "Aucune donnée sensible n'est demandée. Aucun profilage publicitaire n'est réalisé sur ce site.",
    ],
  },
  {
    title: "Finalité du traitement",
    body: [
      "Ces informations sont utilisées exclusivement pour répondre à votre demande, préparer un échange commercial et, le cas échéant, établir une proposition.",
      "Elles ne sont ni revendues, ni louées, ni transmises à des tiers à des fins commerciales.",
    ],
  },
  {
    title: "Base légale et durée de conservation",
    body: [
      "Le traitement repose sur votre consentement, recueilli explicitement lors de l'envoi du formulaire.",
      "Les demandes sont conservées le temps nécessaire au traitement de la relation commerciale, puis archivées ou supprimées.",
    ],
  },
  {
    title: "Sous-traitants",
    body: [
      "L'acheminement des emails est assuré par un prestataire de messagerie professionnel. Ce prestataire traite les données uniquement pour le compte de Dev Hipsters.",
      "Le site peut recourir à un service d'hébergement technique et, le cas échéant, à un service anti-robot pour la protection du formulaire.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "Ce site n'utilise pas de cookies publicitaires ni de traceurs de suivi tiers par défaut. Seuls des mécanismes techniques strictement nécessaires au fonctionnement du site peuvent être employés.",
    ],
  },
  {
    title: "Vos droits",
    body: [
      "Vous pouvez à tout moment demander l'accès, la rectification ou la suppression des informations que vous nous avez transmises.",
      `Pour exercer ces droits, écrivez à ${site.email} ou appelez le ${site.phone}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Confidentialité"
        breadcrumb={[{ label: "Accueil", href: "/" }, { label: "Confidentialité" }]}
        title={["POLITIQUE DE", "CONFIDENTIALITÉ"]}
        intro="Vos données servent à vous répondre. Rien d'autre."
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
