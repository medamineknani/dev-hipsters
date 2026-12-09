export type ServiceDivision = {
  index: string;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  kicker: string;
  statement: string;
  intro: string;
  positioning: string;
  image: string;
  imageAlt: string;
  keyServices: string[];
  deliverables: { label: string; text: string }[];
};

export const divisions: ServiceDivision[] = [
  {
    index: "01",
    slug: "developpement-web",
    href: "/developpement-web",
    shortTitle: "Développement",
    title: "Développement web & transformation digitale",
    kicker: "Technologie",
    statement: "Nous ne livrons pas des sites. Nous construisons des outils qui font tourner votre entreprise.",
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
    slug: "marketing-digital",
    href: "/marketing-digital",
    shortTitle: "Marketing",
    title: "Marketing digital & stratégie",
    kicker: "Croissance",
    statement: "La visibilité sans stratégie ne produit que du bruit. Nous visons des résultats mesurables.",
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
    slug: "studio-contenu",
    href: "/studio-contenu",
    shortTitle: "Studio",
    title: "Création de contenu & production",
    kicker: "Studio — en préparation",
    statement: "Un contenu qui ne ressemble pas à votre marque est un contenu qui ne sert à rien.",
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
];

export const getDivision = (slug: string) => divisions.find((d) => d.slug === slug);

export type ApproachStep = { index: string; title: string; text: string };

export const approach: ApproachStep[] = [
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
];

export type Value = { title: string; text: string };

export const values: Value[] = [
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
];

export type PortfolioItem = {
  title: string;
  category: string;
  description: string;
  image: string | null;
  year: string;
  status: "published" | "placeholder";
};

/**
 * Portfolio — structure prête à être alimentée.
 * Remplacez / ajoutez des entrées : l'interface s'adapte automatiquement.
 * Laisser `image: null` affiche un placeholder éditorial.
 */
export const portfolio: PortfolioItem[] = [
  {
    title: "Projet à venir",
    category: "Sites corporate",
    description: "Emplacement réservé pour une réalisation web.",
    image: null,
    year: "—",
    status: "placeholder",
  },
  {
    title: "Projet à venir",
    category: "E-commerce",
    description: "Emplacement réservé pour une boutique en ligne.",
    image: null,
    year: "—",
    status: "placeholder",
  },
  {
    title: "Projet à venir",
    category: "Transformation digitale",
    description: "Emplacement réservé pour une plateforme métier.",
    image: null,
    year: "—",
    status: "placeholder",
  },
  {
    title: "Projet à venir",
    category: "Production vidéo",
    description: "Emplacement réservé pour un film de marque.",
    image: null,
    year: "—",
    status: "placeholder",
  },
];

export const serviceOptions = [
  "Site web corporate / vitrine",
  "E-commerce",
  "Application web / plateforme métier",
  "Transformation digitale",
  "Stratégie & marketing digital",
  "Réseaux sociaux & contenu",
  "Publicité payante",
  "Production vidéo / photo",
  "Autre",
] as const;

export const budgetOptions = [
  "À définir",
  "Moins de 3 000 DT",
  "3 000 – 8 000 DT",
  "8 000 – 20 000 DT",
  "Plus de 20 000 DT",
] as const;
