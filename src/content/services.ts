import type { Locale } from "@/i18n/config";

export type ServiceDivision = {
  index: string;
  /** Identifiant de page pour construire les liens localisés. */
  page: "web" | "marketing" | "studio";
  shortTitle: string;
  title: string;
  kicker: string;
  statement: string;
  intro: string;
  positioning: string;
  image: string;
  imageAlt: string;
  keyServices: string[];
  deliverables: { label: string; text: string }[];
};

type ServicesCopy = {
  divisions: ServiceDivision[];
  approach: { index: string; title: string; text: string }[];
  values: { title: string; text: string }[];
  portfolio: {
    title: string;
    category: string;
    description: string;
    image: string | null;
    year: string;
  }[];
  serviceOptions: string[];
  budgetOptions: string[];
};

export const servicesCopy: Record<Locale, ServicesCopy> = {
  fr: {
    divisions: [
      {
        index: "01",
        page: "web",
        shortTitle: "Développement",
        title: "Développement web & transformation digitale",
        kicker: "Technologie",
        statement:
          "Nous ne livrons pas des sites. Nous construisons des outils qui font tourner votre entreprise.",
        intro:
          "Un site vitrine qui ne génère rien, un back-office que personne n'utilise, un process qui tient sur un tableur : nous partons de là. Notre travail : traduire votre réalité opérationnelle en outils numériques simples, rapides et durables.",
        positioning:
          "Chaque solution est conçue à partir de vos contraintes métier réelles — vos flux, vos équipes, vos clients — et non à partir d'un modèle préfabriqué.",
        image: "/images/svc-web.jpg",
        imageAlt:
          "Panneaux de verre translucides gravés de circuits lumineux, traversés par un trait de lumière vert acide, sur fond noir profond",
        keyServices: [
          "Sites corporate & institutionnels",
          "E-commerce & boutiques en ligne",
          "Applications web sur mesure",
          "Plateformes métier & espaces clients",
          "Transformation digitale industrielle",
          "Digitalisation des processus",
          "Intégration d'outils & systèmes",
        ],
        deliverables: [
          { label: "Sites web", text: "Vitrine, corporate, institutionnel" },
          { label: "Commerce", text: "Boutiques, catalogues, paiement" },
          { label: "Sur mesure", text: "Applications & plateformes métier" },
        ],
      },
      {
        index: "02",
        page: "marketing",
        shortTitle: "Marketing",
        title: "Marketing digital & stratégie",
        kicker: "Croissance",
        statement:
          "La visibilité sans stratégie ne produit que du bruit. Nous visons des résultats mesurables.",
        intro:
          "Nous aidons les entreprises à construire une présence en ligne cohérente, ancrée dans leur marché et pilotée par la donnée. De l'audit initial à l'optimisation des campagnes, chaque décision répond à un objectif business.",
        positioning:
          "Stratégie, créativité et performance marketing réunies pour transformer votre visibilité digitale en croissance concrète.",
        image: "/images/svc-marketing.jpg",
        imageAlt:
          "Lignes de données lumineuses vert acide s'élevant en plans successifs dans un espace charbon sombre",
        keyServices: [
          "Étude de marché & analyse concurrentielle",
          "Audit marketing digital",
          "Définition de stratégie marketing",
          "Stratégie & gestion des réseaux sociaux",
          "Stratégie de contenu & planning éditorial",
          "Publicité payante (Meta Ads, Google Ads)",
          "Suivi & optimisation des performances",
        ],
        deliverables: [
          { label: "Audit", text: "Diagnostic & opportunités" },
          { label: "Stratégie", text: "Positionnement & plan d'action" },
          { label: "Acquisition", text: "Campagnes & optimisation" },
        ],
      },
      {
        index: "03",
        page: "studio",
        shortTitle: "Studio",
        title: "Création de contenu & production",
        kicker: "Studio — en préparation",
        statement:
          "Un contenu qui ne ressemble pas à votre marque est un contenu qui ne sert à rien.",
        intro:
          "Nous préparons un studio de production dédié aux professionnels, entrepreneurs et marques. Un espace pensé pour créer des images et des vidéos qui portent une intention, du concept initial à la livraison finale.",
        positioning:
          "Nous aidons les professionnels et les marques à s'exprimer par un contenu visuel fort, du concept à la production finale.",
        image: "/images/svc-studio.jpg",
        imageAlt:
          "Caméra de cinéma en silhouette sur trépied dans un studio sombre, éclairée par une lumière verte acide et un diffuseur blanc",
        keyServices: [
          "Tournage vidéo professionnel",
          "Formats courts (Reels, TikTok, Shorts)",
          "Production de contenus UGC",
          "Films corporate & promotionnels",
          "Photographie & vidéo produit",
          "Personal branding",
          "Interviews & formats podcast",
          "Montage & post-production",
          "Motion design & narration visuelle",
        ],
        deliverables: [
          { label: "Concept", text: "Idée, script, direction" },
          { label: "Production", text: "Tournage & captation" },
          { label: "Post", text: "Montage, motion, livraison" },
        ],
      },
    ],
    approach: [
      {
        index: "01",
        title: "Découvrir",
        text: "Nous prenons le temps de comprendre votre activité, vos objectifs et vos contraintes réelles. Pas de brief générique : des questions précises, sur le terrain.",
      },
      {
        index: "02",
        title: "Stratégiser",
        text: "Nous définissons l'approche, le périmètre et les priorités. Vous savez ce qui sera fait, dans quel ordre, et pourquoi.",
      },
      {
        index: "03",
        title: "Créer",
        text: "Design, développement, production. Nous exécutons avec exigence, en vous tenant informé à chaque étape clé.",
      },
      {
        index: "04",
        title: "Optimiser",
        text: "Nous mesurons, analysons et ajustons. Un projet livré n'est pas un projet terminé : il commence à vivre.",
      },
    ],
    values: [
      {
        title: "Expertise pluridisciplinaire",
        text: "Développement, marketing et production réunis sous un même toit. Une vision complète, pas trois prestataires qui se renvoient la balle.",
      },
      {
        title: "Solutions sur mesure",
        text: "Aucun projet ne ressemble à un autre. Nous adaptons la technologie et les moyens à votre réalité, jamais l'inverse.",
      },
      {
        title: "Pensée stratégique & créative",
        text: "La créativité n'a de valeur que si elle sert un objectif. Nous pensons d'abord le pourquoi, ensuite le comment.",
      },
      {
        title: "Approche orientée business",
        text: "Des indicateurs, des livrables, des délais. Nous parlons résultats, pas seulement design.",
      },
      {
        title: "Accompagnement de bout en bout",
        text: "De la première réunion au suivi après livraison, un interlocuteur unique qui connaît votre projet.",
      },
      {
        title: "Technique & exécution créative",
        text: "Une exigence d'ingénieur, un œil de studio. La rigueur au service de l'esthétique.",
      },
    ],
    portfolio: [
      {
        title: "Projet à venir",
        category: "Sites corporate",
        description: "Emplacement réservé pour une réalisation web.",
        image: null,
        year: "—",
      },
      {
        title: "Projet à venir",
        category: "E-commerce",
        description: "Emplacement réservé pour une boutique en ligne.",
        image: null,
        year: "—",
      },
      {
        title: "Projet à venir",
        category: "Transformation digitale",
        description: "Emplacement réservé pour une plateforme métier.",
        image: null,
        year: "—",
      },
      {
        title: "Projet à venir",
        category: "Production vidéo",
        description: "Emplacement réservé pour un film de marque.",
        image: null,
        year: "—",
      },
    ],
    serviceOptions: [
      "Site web corporate / vitrine",
      "E-commerce",
      "Application web / plateforme métier",
      "Transformation digitale",
      "Stratégie & marketing digital",
      "Réseaux sociaux & contenu",
      "Publicité payante",
      "Production vidéo / photo",
      "Autre",
    ],
    budgetOptions: [
      "À définir",
      "Moins de 3 000 DT",
      "3 000 – 8 000 DT",
      "8 000 – 20 000 DT",
      "Plus de 20 000 DT",
    ],
  },

  en: {
    divisions: [
      {
        index: "01",
        page: "web",
        shortTitle: "Development",
        title: "Web development & digital transformation",
        kicker: "Technology",
        statement:
          "We don't ship websites. We build the tools that run your business.",
        intro:
          "A showcase site that generates nothing, a back office nobody uses, a process that lives in a spreadsheet: that's where we start. Our job is to translate how you actually operate into digital tools that are simple, fast and built to last.",
        positioning:
          "Every solution is designed around your real business constraints — your workflows, your teams, your customers — not around a template.",
        image: "/images/svc-web.jpg",
        imageAlt:
          "Translucent glass panels etched with luminous circuitry, crossed by a streak of acid-green light on a deep black background",
        keyServices: [
          "Corporate & institutional websites",
          "E-commerce & online stores",
          "Custom web applications",
          "Business platforms & client portals",
          "Industrial digital transformation",
          "Process digitalisation",
          "Tool & system integration",
        ],
        deliverables: [
          { label: "Websites", text: "Showcase, corporate, institutional" },
          { label: "Commerce", text: "Stores, catalogues, payments" },
          { label: "Custom", text: "Applications & business platforms" },
        ],
      },
      {
        index: "02",
        page: "marketing",
        shortTitle: "Marketing",
        title: "Digital marketing & strategy",
        kicker: "Growth",
        statement:
          "Visibility without strategy only produces noise. We aim for measurable results.",
        intro:
          "We help companies build a coherent online presence, grounded in their market and driven by data. From the initial audit to campaign optimisation, every decision answers a business objective.",
        positioning:
          "Strategy, creativity and performance marketing combined to turn digital visibility into real growth.",
        image: "/images/svc-marketing.jpg",
        imageAlt:
          "Luminous acid-green data lines rising in successive planes through dark charcoal space",
        keyServices: [
          "Market research & competitor analysis",
          "Digital marketing audit",
          "Marketing strategy definition",
          "Social media strategy & management",
          "Content strategy & editorial planning",
          "Paid advertising (Meta Ads, Google Ads)",
          "Performance tracking & optimisation",
        ],
        deliverables: [
          { label: "Audit", text: "Diagnosis & opportunities" },
          { label: "Strategy", text: "Positioning & action plan" },
          { label: "Acquisition", text: "Campaigns & optimisation" },
        ],
      },
      {
        index: "03",
        page: "studio",
        shortTitle: "Studio",
        title: "Content creation & production",
        kicker: "Studio — in preparation",
        statement:
          "Content that doesn't look like your brand is content that does no work.",
        intro:
          "We are building a production studio for professionals, entrepreneurs and brands — a space designed to create images and video that carry intent, from the first concept to final delivery.",
        positioning:
          "We help professionals and brands express themselves through strong visual content, from concept to final production.",
        image: "/images/svc-studio.jpg",
        imageAlt:
          "Cinema camera silhouetted on a tripod in a dark studio, lit by acid-green practical light and a white softbox",
        keyServices: [
          "Professional video shoots",
          "Short-form content (Reels, TikTok, Shorts)",
          "UGC-style production",
          "Corporate & promotional films",
          "Product photography & videography",
          "Personal branding",
          "Interviews & podcast formats",
          "Editing & post-production",
          "Motion design & visual storytelling",
        ],
        deliverables: [
          { label: "Concept", text: "Idea, script, direction" },
          { label: "Production", text: "Shoot & capture" },
          { label: "Post", text: "Editing, motion, delivery" },
        ],
      },
    ],
    approach: [
      {
        index: "01",
        title: "Discover",
        text: "We take the time to understand your business, your objectives and your real constraints. No generic brief — precise questions, on the ground.",
      },
      {
        index: "02",
        title: "Strategise",
        text: "We define the approach, the scope and the priorities. You know what will be done, in what order, and why.",
      },
      {
        index: "03",
        title: "Create",
        text: "Design, development, production. We execute with rigour and keep you informed at every key milestone.",
      },
      {
        index: "04",
        title: "Optimise",
        text: "We measure, analyse and adjust. A delivered project isn't a finished project — it starts living.",
      },
    ],
    values: [
      {
        title: "Multidisciplinary expertise",
        text: "Development, marketing and production under one roof. One complete view, not three suppliers passing the work around.",
      },
      {
        title: "Tailor-made solutions",
        text: "No two projects look alike. We adapt the technology and the means to your reality, never the other way around.",
      },
      {
        title: "Strategic & creative thinking",
        text: "Creativity only has value when it serves an objective. We think about the why first, the how second.",
      },
      {
        title: "Business-oriented approach",
        text: "Indicators, deliverables, deadlines. We talk about results, not just design.",
      },
      {
        title: "End-to-end support",
        text: "From the first meeting to post-delivery follow-up, one direct contact who knows your project.",
      },
      {
        title: "Technical & creative execution",
        text: "An engineer's rigour, a studio's eye. Precision in the service of aesthetics.",
      },
    ],
    portfolio: [
      {
        title: "Upcoming project",
        category: "Corporate websites",
        description: "Placeholder for a web project.",
        image: null,
        year: "—",
      },
      {
        title: "Upcoming project",
        category: "E-commerce",
        description: "Placeholder for an online store.",
        image: null,
        year: "—",
      },
      {
        title: "Upcoming project",
        category: "Digital transformation",
        description: "Placeholder for a business platform.",
        image: null,
        year: "—",
      },
      {
        title: "Upcoming project",
        category: "Video production",
        description: "Placeholder for a brand film.",
        image: null,
        year: "—",
      },
    ],
    serviceOptions: [
      "Corporate / showcase website",
      "E-commerce",
      "Web application / business platform",
      "Digital transformation",
      "Digital strategy & marketing",
      "Social media & content",
      "Paid advertising",
      "Video / photo production",
      "Other",
    ],
    budgetOptions: [
      "To be defined",
      "Under 3,000 TND",
      "3,000 – 8,000 TND",
      "8,000 – 20,000 TND",
      "Over 20,000 TND",
    ],
  },
};
