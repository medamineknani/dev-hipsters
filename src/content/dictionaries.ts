import type { Locale } from "@/i18n/config";

/** Contenu éditorial de chaque page, par langue. */
type Dictionary = {
  home: {
    metaTitle: string;
    metaDescription: string;
    heroEyebrow: string;
    heroDivisions: string;
    heroTitleLines: string[];
    heroAccent: string;
    heroParagraph: string;
    introEyebrow: string;
    introTitleA: string;
    introTitleB: string;
    introP1: string;
    introP2: string;
    stats: { value: string; label: string }[];
    marquee: string[];
    servicesEyebrow: string;
    servicesTitleA: string;
    servicesTitleB: string;
    servicesIntro: string;
    servicesAction: string;
    whyEyebrow: string;
    whyTitleLines: string[];
    whyIntro: string;
    approachLabel: string;
    approachTitleA: string;
    approachTitleB: string;
    approachIntro: string;
    approachOutro: string;
    portfolioEyebrow: string;
    portfolioTitleA: string;
    portfolioTitleB: string;
    portfolioIntro: string;
    portfolioHint: string;
    portfolioPlaceholder: string;
    ctaTitle: string[];
    ctaPrimary: string;
    ctaSource: string;
  };
  expertise: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string[];
    accent: string;
    intro: string;
    overviewEyebrow: string;
    overviewTitleA: string;
    overviewTitleB: string;
    overviewIntro: string;
    ctaTitle: string[];
    ctaText: string;
    ctaPrimary: string;
    ctaEyebrow: string;
  };
  web: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string[];
    accent: string;
    intro: string;
    imageAlt: string;
    meta: { label: string; value: string }[];
    offeringsEyebrow: string;
    offeringsTitleA: string;
    offeringsTitleB: string;
    offeringsIntro: string;
    offerings: { title: string; text: string; detail: string[] }[];
    statementLabel: string;
    statementLines: string[];
    statementText: string;
    statementFootnote: string;
    methodEyebrow: string;
    methodTitleA: string;
    methodTitleB: string;
    methodIntro: string;
    method: { phase: string; title: string; text: string }[];
    techEyebrow: string;
    techTitle: string;
    techIntro: string;
    techLabel: string;
    tech: { name: string; note: string }[];
    ctaTitle: string[];
    ctaText: string;
    ctaPrimary: string;
  };
  marketing: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string[];
    accent: string;
    intro: string;
    imageAlt: string;
    meta: { label: string; value: string }[];
    pillarsEyebrow: string;
    pillarsTitleA: string;
    pillarsTitleB: string;
    pillarsIntro: string;
    pillars: { title: string; text: string }[];
    servicesEyebrow: string;
    servicesTitleA: string;
    servicesTitleB: string;
    servicesIntro: string;
    offerings: { title: string; text: string; detail: string[] }[];
    statementLabel: string;
    statementLines: string[];
    statementText: string;
    statementFootnote: string;
    ctaTitle: string[];
    ctaText: string;
    ctaPrimary: string;
    ctaEyebrow: string;
  };
  studio: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string[];
    accent: string;
    intro: string;
    imageAlt: string;
    meta: { label: string; value: string }[];
    noticeTitle: string;
    noticeText: string;
    noticeCta: string;
    conceptEyebrow: string;
    conceptTitleA: string;
    conceptTitleB: string;
    conceptP1: string;
    conceptP2: string;
    conceptChips: string[];
    imageAlt2: string;
    imageAlt3: string;
    imageCaption: string;
    servicesEyebrow: string;
    servicesTitleA: string;
    servicesTitleB: string;
    servicesIntro: string;
    services: { title: string; text: string; detail: string[] }[];
    flowEyebrow: string;
    flowTitle: string;
    flow: { title: string; text: string }[];
    statementLabel: string;
    statementLines: string[];
    statementText: string;
    statementFootnote: string;
    ctaTitle: string[];
    ctaText: string;
    ctaPrimary: string;
    ctaEyebrow: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string[];
    accent: string;
    intro: string;
    imageAlt: string;
    meta: { label: string; value: string }[];
    philosophyEyebrow: string;
    philosophyTitle: string[];
    philosophyP1: string;
    philosophyP2: string;
    philosophyP3: string;
    directorEyebrow: string;
    directorRole: string;
    directorName: string;
    directorP1: string;
    directorP2: string;
    directorPhotoNote: string;
    directorAlt: string;
    valuesEyebrow: string;
    valuesTitleA: string;
    valuesTitleB: string;
    statementLabel: string;
    statementLines: string[];
    statementText: string;
    statementFootnote: string;
    ctaTitle: string[];
    ctaText: string;
    ctaPrimary: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    titleLines: string[];
    intro: string;
    channels: { label: string; value: string; hint: string }[];
    formTitle: string;
    stickyTitle: string;
    companyLabel: string;
    companyDirector: string;
    addressLabel: string;
    addressValue: string;
    addressNote: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    helpTitle: string;
    helpText: string;
    helpCta: string;
    nextTitle: string;
    nextSteps: string[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      budgetLabel: string;
      budgetOptional: string;
      budgetNone: string;
      messageLabel: string;
      messagePlaceholder: string;
      messageHint: string;
      consentPrefix: string;
      consentLink: string;
      consentSuffix: string;
      submit: string;
      submitting: string;
      responseNote: string;
      privacyNote: string;
      successTitle: string;
      successOther: string;
      successWhatsapp: string;
      selectPrompt: string;
      errors: {
        name: string;
        email: string;
        phone: string;
        service: string;
        message: string;
        consent: string;
        generic: string;
        tooFast: string;
        network: string;
      };
    };
  };
  legal: {
    metaTitle: string;
    eyebrow: string;
    title: string[];
    intro: string;
    updated: string;
    blocks: { title: string; body: string[] }[];
  };
  privacy: {
    metaTitle: string;
    eyebrow: string;
    title: string[];
    intro: string;
    updated: string;
    blocks: { title: string; body: string[] }[];
  };
};

export const dictionaries: Record<Locale, Dictionary> = {
  fr: {
    home: {
      metaTitle:
        "Agence digitale à Sousse, Tunisie — Développement web, marketing & contenu",
      metaDescription:
        "Dev Hipsters accompagne les entreprises tunisiennes en développement web, transformation digitale, marketing digital et production de contenu. Un seul partenaire, trois expertises.",
      heroEyebrow: "Agence digitale · Sousse, Tunisie",
      heroDivisions: "Développement · Marketing · Studio",
      heroTitleLines: ["WE BUILD", "DIGITAL", "EXPERIENCES"],
      heroAccent: "That move businesses forward.",
      heroParagraph:
        "Des plateformes numériques à la transformation digitale, des stratégies marketing au storytelling visuel : nous aidons les entreprises ambitieuses à transformer leurs idées en impact concret.",
      introEyebrow: "L'agence",
      introTitleA: "Plus qu'une agence digitale.",
      introTitleB: "Votre partenaire de croissance.",
      introP1:
        "Dev Hipsters réunit trois disciplines — la technologie, la stratégie et la création — dans une même structure, à Sousse. Cette proximité nous permet de penser un projet dans son ensemble plutôt que de le découper en prestations isolées.",
      introP2:
        "Nous travaillons avec des entreprises qui veulent avancer : structurer leur présence en ligne, digitaliser leurs opérations, ou donner à leur marque une expression visuelle à la hauteur de ce qu'elles construisent.",
      stats: [
        { value: "03", label: "Domaines d'expertise" },
        { value: "01", label: "Interlocuteur unique" },
        { value: "Sousse", label: "Notre base" },
      ],
      marquee: [
        "Développement web",
        "Transformation digitale",
        "E-commerce",
        "Stratégie marketing",
        "Social media",
        "Production vidéo",
        "Contenu de marque",
      ],
      servicesEyebrow: "03 domaines, une seule équipe",
      servicesTitleA: "Nos expertises",
      servicesTitleB: "au service de votre croissance.",
      servicesIntro:
        "Trois divisions complémentaires, conçues pour fonctionner ensemble. Vous pouvez n'en activer qu'une — ou nous confier la chaîne complète.",
      servicesAction: "Vue d'ensemble",
      whyEyebrow: "Pourquoi Dev Hipsters",
      whyTitleLines: [
        "Un partenaire.",
        "Trois expertises.",
        "Des possibilités sans limite.",
      ],
      whyIntro:
        "Nous ne cherchons pas à cocher toutes les cases d'un catalogue de prestations. Nous cherchons la combinaison qui fera réellement bouger votre entreprise.",
      approachLabel: "Notre méthode",
      approachTitleA: "Quatre étapes.",
      approachTitleB: "Zéro zone d'ombre.",
      approachIntro:
        "Un cadre de travail clair, du premier échange au suivi après livraison. À chaque étape, vous savez où nous en sommes et ce que vous obtenez.",
      approachOutro:
        "Vous avez un projet mais pas encore de brief ? C'est normal. C'est précisément là que notre méthode commence.",
      portfolioEyebrow: "Réalisations",
      portfolioTitleA: "Le travail parle.",
      portfolioTitleB: "Le reste est décoratif.",
      portfolioIntro:
        "Nos études de cas sont en cours de publication. Cette sélection est mise à jour au fil des projets livrés — revenez bientôt, ou demandez-nous une présentation directe.",
      portfolioHint: "Structure prête à être alimentée depuis",
      portfolioPlaceholder: "Emplacement disponible",
      ctaTitle: ["LET'S BUILD", "SOMETHING GREAT", "TOGETHER."],
      ctaPrimary: "Démarrer un projet",
      ctaSource: "Prochaine étape",
    },
    expertise: {
      metaTitle: "Nos expertises — Web, marketing et studio de contenu",
      metaDescription:
        "Trois divisions complémentaires : développement web et transformation digitale, marketing digital et stratégie, studio de contenu. Découvrez les expertises de Dev Hipsters à Sousse.",
      eyebrow: "Nos expertises",
      title: ["TROIS MÉTIERS.", "UNE SEULE", "ÉQUIPE."],
      accent: "Choisissez une expertise — ou combinez-les.",
      intro:
        "Développement web, marketing digital et production de contenu. Chaque division fonctionne de manière autonome, mais leur combinaison produit des résultats qu'aucune ne pourrait atteindre seule.",
      overviewEyebrow: "Vue d'ensemble",
      overviewTitleA: "Ce que nous",
      overviewTitleB: "savons faire.",
      overviewIntro:
        "Parcourez les trois domaines ci-dessous pour comprendre concrètement le périmètre de chaque expertise.",
      ctaTitle: ["VOUS NE SAVEZ PAS", "OÙ COMMENCER ?", "C'EST NORMAL."],
      ctaText:
        "Décrivez votre situation en quelques lignes. Nous vous indiquons quelle expertise activer en premier — et ce qui peut attendre.",
      ctaPrimary: "Poser ma question",
      ctaEyebrow: "Orientation",
    },
    web: {
      metaTitle: "Développement web & transformation digitale en Tunisie",
      metaDescription:
        "Sites corporate, e-commerce, applications web sur mesure et digitalisation des processus métier. Dev Hipsters conçoit des solutions digitales adaptées aux entreprises tunisiennes, depuis Sousse.",
      eyebrow: "Technologie",
      title: ["DÉVELOPPEMENT WEB", "& TRANSFORMATION", "DIGITALE"],
      accent: "Nous ne livrons pas des sites. Nous construisons des outils.",
      intro:
        "Sites corporate, boutiques en ligne, applications métier : chaque solution est conçue à partir de vos contraintes réelles. Pas de modèle préfabriqué, pas de fonctionnalité décorative — un outil qui sert votre activité au quotidien.",
      imageAlt:
        "Panneaux de verre gravés de circuits lumineux traversés par une lumière verte acide",
      meta: [
        { label: "Basés à", value: "Sousse, Tunisie" },
        { label: "Interlocuteur", value: "Unique" },
        { label: "Suivi", value: "Après livraison" },
      ],
      offeringsEyebrow: "Ce que nous construisons",
      offeringsTitleA: "Des outils numériques",
      offeringsTitleB: "pensés pour votre métier.",
      offeringsIntro:
        "Six familles de solutions, une même exigence : que l'outil s'adapte à votre organisation, et non l'inverse.",
      offerings: [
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
      ],
      statementLabel: "Notre conviction",
      statementLines: ["UN SITE EST UN OUTIL.", "PAS UNE BROCHURE."],
      statementText:
        "Un site doit réduire le travail de vos équipes, raccourcir vos cycles de vente ou vous faire gagner en visibilité. Si une fonctionnalité ne produit aucun de ces effets, elle n'a pas sa place dans le projet.",
      statementFootnote: "Conception orientée usage · Sousse, Tunisie",
      methodEyebrow: "Méthode de développement",
      methodTitleA: "Un projet cadré.",
      methodTitleB: "Un livrable attendu.",
      methodIntro:
        "Quatre phases, des points de validation à chaque étape, et un périmètre écrit dès le départ. C'est ce qui évite les dérives de délai et de budget.",
      method: [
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
      ],
      techEyebrow: "Technologies & expertise technique",
      techTitle: "Une stack choisie, jamais subie.",
      techIntro:
        "Nous sélectionnons les technologies selon vos besoins réels : rapidité de mise en œuvre, coût de maintenance, compétences disponibles en interne, capacité d'évolution.",
      techLabel: "Stack & outils",
      tech: [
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
      ],
      ctaTitle: ["UN PROJET WEB", "À CADRER ?"],
      ctaText:
        "Un site à refondre, une boutique à lancer, un process à digitaliser ? Parlez-nous de votre contexte en quelques lignes — nous identifions ensemble le point de départ le plus utile.",
      ctaPrimary: "Discuter de mon projet web",
    },
    marketing: {
      metaTitle: "Marketing digital & stratégie en Tunisie",
      metaDescription:
        "Étude de marché, stratégie marketing, gestion des réseaux sociaux, publicité Meta Ads et Google Ads : Dev Hipsters construit une présence digitale mesurable pour les entreprises tunisiennes.",
      eyebrow: "Croissance",
      title: ["MARKETING DIGITAL", "& STRATÉGIE"],
      accent: "La visibilité sans stratégie ne produit que du bruit.",
      intro:
        "Nous aidons les entreprises à construire une présence en ligne cohérente, ancrée dans leur marché et pilotée par la donnée. De l'analyse concurrentielle à l'optimisation des campagnes, chaque décision répond à un objectif business.",
      imageAlt:
        "Lignes de données lumineuses vert acide s'élevant en plans successifs sur fond charbon",
      meta: [
        { label: "Approche", value: "Data-driven" },
        { label: "Canaux", value: "Organique + Payant" },
        { label: "Suivi", value: "Reporting régulier" },
      ],
      pillarsEyebrow: "Quatre piliers",
      pillarsTitleA: "Une croissance",
      pillarsTitleB: "qui se pilote.",
      pillarsIntro:
        "Le marketing digital n'est pas une série d'actions ponctuelles. C'est un système : quatre piliers qui se renforcent mutuellement.",
      pillars: [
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
      ],
      servicesEyebrow: "Nos prestations",
      servicesTitleA: "De l'analyse du marché",
      servicesTitleB: "à l'optimisation des campagnes.",
      servicesIntro:
        "Nous pouvons intervenir sur l'ensemble de la chaîne ou uniquement sur le maillon qui vous manque.",
      offerings: [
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
        {
          title: "Personal branding & influence",
          text: "Nous aidons dirigeants et experts à construire une présence personnelle cohérente : positionnement, ligne de contenu, prise de parole. Une voix crédible se travaille dans la durée.",
          detail: ["Positionnement", "Prise de parole", "LinkedIn"],
        },
      ],
      statementLabel: "Notre exigence",
      statementLines: ["DES RÉSULTATS", "QUI SE MESURENT."],
      statementText:
        "Nous définissons avec vous les indicateurs qui comptent avant de lancer quoi que ce soit. Visibilité, trafic, leads, ventes : à chaque objectif correspond une mesure, et à chaque mesure une décision.",
      statementFootnote: "Stratégie · Contenu · Acquisition · Analyse",
      ctaTitle: ["VOTRE PRÉSENCE", "MÉRITE MIEUX", "QU'UN HASARD."],
      ctaText:
        "Vous souhaitez structurer votre marketing digital, reprendre la main sur vos réseaux sociaux ou rendre vos campagnes rentables ? Commençons par un état des lieux.",
      ctaPrimary: "Demander un audit",
      ctaEyebrow: "Parlons stratégie",
    },
    studio: {
      metaTitle: "Studio de contenu & production vidéo à Sousse",
      metaDescription:
        "Production vidéo, formats courts, UGC, photo produit et personal branding : Dev Hipsters prépare un studio de contenu dédié aux professionnels et aux marques à Sousse, Tunisie.",
      eyebrow: "Studio de contenu",
      title: ["YOUR IDEAS.", "OUR STUDIO.", "CONTENT THAT CONNECTS."],
      accent: "Votre histoire mérite mieux qu'un contenu générique.",
      intro:
        "Nous préparons un studio de production dédié aux professionnels, entrepreneurs et marques : un espace conçu pour créer des contenus qui portent une intention, du concept initial à la livraison finale.",
      imageAlt:
        "Studio de production en préparation avec cyclorama noir, projecteurs et filet lumineux vert acide",
      meta: [
        { label: "Statut du studio", value: "En préparation" },
        { label: "Demandes", value: "Ouvertes" },
        { label: "Basé à", value: "Sousse, Tunisie" },
      ],
      noticeTitle: "Studio en cours de préparation",
      noticeText:
        "Le studio physique ouvre prochainement à Sousse. Les demandes de production et les réservations de sessions sont d'ores et déjà possibles — nous planifions les projets en amont de l'ouverture.",
      noticeCta: "Réserver une session",
      conceptEyebrow: "Le concept",
      conceptTitleA: "Un lieu pensé",
      conceptTitleB: "pour l'image.",
      conceptP1:
        "Un studio de contenu n'est pas une salle avec une caméra. C'est un environnement contrôlé où la lumière, le son et la direction artistique servent un message unique. C'est ce que nous construisons à Sousse.",
      conceptP2:
        "Le Studio Dev Hipsters réunira un plateau modulable, un espace fond neutre, un coin dédié aux produits et une régie de post-production. L'objectif : permettre aux marques et aux professionnels de la région de produire des contenus de qualité sans dépendre de l'étranger.",
      conceptChips: [
        "Plateau modulable",
        "Fond neutre",
        "Coin produit",
        "Régie post-prod",
      ],
      imageAlt2:
        "Caméra de cinéma sur trépied en silhouette, éclairée par une lumière verte acide dans un studio sombre",
      imageAlt3:
        "Plateau de studio vide éclairé par des projecteurs et un filet lumineux vert",
      imageCaption: "Plateau — ouverture prochaine",
      servicesEyebrow: "Services de production",
      servicesTitleA: "Du concept",
      servicesTitleB: "à la livraison finale.",
      servicesIntro:
        "Une chaîne de production complète, mobilisable en partie ou dans son intégralité.",
      services: [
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
      ],
      flowEyebrow: "Déroulé d'une production",
      flowTitle: "Quatre temps, un résultat maîtrisé.",
      flow: [
        {
          title: "Concept & direction",
          text: "Compréhension de la marque, intentions, références et script. On définit ce que l'image doit dire avant de la tourner.",
        },
        {
          title: "Pré-production",
          text: "Repérages, découpage, casting si nécessaire, plan de tournage et logistique. Rien n'est improvisé le jour J.",
        },
        {
          title: "Tournage",
          text: "Équipe, matériel et lumière réunis. Un plateau organisé qui respecte le planning et le budget convenus.",
        },
        {
          title: "Post-production",
          text: "Montage, étalonnage, son, habillage et déclinaisons. Livraison prête à publier, format par format.",
        },
      ],
      statementLabel: "Notre approche du contenu",
      statementLines: ["UNE IMAGE N'EST PAS", "UN DÉCOR. C'EST", "UN ARGUMENT."],
      statementText:
        "Chaque plan doit servir une intention. Nous ne produisons pas de la vidéo pour remplir un calendrier éditorial — nous produisons les images qui font comprendre qui vous êtes et pourquoi vous méritez la confiance.",
      statementFootnote: "Concept · Production · Post-production",
      ctaTitle: ["PRÉPARONS VOTRE", "PROCHAINE", "PRODUCTION."],
      ctaText:
        "Parlez-nous de votre projet vidéo ou photo. Nous vous proposons un format adapté à votre objectif, votre calendrier et votre budget — même avant l'ouverture officielle du studio.",
      ctaPrimary: "Réserver une session",
      ctaEyebrow: "Demande de booking",
    },
    about: {
      metaTitle: "L'agence — Technologie et créativité, à Sousse",
      metaDescription:
        "Dev Hipsters est une société digitale pluridisciplinaire basée à Sousse, Tunisie, dirigée par Mohamed Amine Knani. Technologie, stratégie et création réunies sous un même toit.",
      eyebrow: "L'agence",
      title: ["TECHNOLOGY", "MEETS", "CREATIVITY."],
      accent: "Une société digitale, pas un catalogue de prestations.",
      intro:
        "Dev Hipsters est une société digitale pluridisciplinaire basée à Sousse, en Tunisie. Nous réunissons le développement, la stratégie marketing et la production de contenu dans une même structure, pour accompagner les entreprises qui veulent évoluer concrètement.",
      imageAlt:
        "Intérieur d'atelier sombre et minimaliste éclairé par une longue lampe vert acide",
      meta: [
        { label: "Basés à", value: "Sousse, Tunisie" },
        { label: "Direction", value: "M. A. Knani" },
        { label: "Domaines", value: "Web · Marketing · Studio" },
      ],
      philosophyEyebrow: "Notre philosophie",
      philosophyTitle: ["La technique", "au service", "du sens."],
      philosophyP1:
        "Nous avons créé Dev Hipsters avec une idée simple : les entreprises n'ont pas besoin de plus de prestataires, elles ont besoin de moins d'intermédiaires et de plus de cohérence. Un site, une campagne et une vidéo de marque qui se contredisent produisent moins qu'un seul dispositif bien pensé.",
      philosophyP2:
        "C'est pourquoi nous avons réuni trois métiers qui, ailleurs, vivent séparés. Le développeur comprend les contraintes du marketeur. Le créatif connaît les formats que la plateforme récompense. Et le stratège sait ce que le code permet de mesurer.",
      philosophyP3:
        "Nous travaillons avec exigence, sans jargon inutile, et avec une obsession : que chaque livrable serve réellement votre activité. Sousse est notre base — notre terrain d'action s'étend à toute la Tunisie et au-delà.",
      directorEyebrow: "Direction",
      directorRole: "Directeur associé — Dev Hipsters",
      directorName: "Mohamed Amine Knani",
      directorP1:
        "Mohamed Amine Knani dirige Dev Hipsters et porte la vision pluridisciplinaire de la société. Son rôle : faire dialoguer les trois divisions pour que chaque projet soit pensé comme un ensemble cohérent, et non comme une succession de livrables indépendants.",
      directorP2:
        "Il suit personnellement les projets dès la phase de cadrage, arbitre les choix techniques et créatifs, et reste l'interlocuteur direct des clients tout au long de la collaboration.",
      directorPhotoNote: "Portrait à venir",
      directorAlt:
        "Portrait de Mohamed Amine Knani, directeur associé de Dev Hipsters, bras croisés sur fond bleu nuit",
      valuesEyebrow: "Ce qui nous distingue",
      valuesTitleA: "Une méthode,",
      valuesTitleB: "pas des promesses.",
      statementLabel: "Engagement",
      statementLines: [
        "NOUS PRÉFÉRONS",
        "UN PROJET BIEN FAIT",
        "À DIX PROJETS VITE FAITS.",
      ],
      statementText:
        "Nous choisissons les collaborations dans lesquelles nous pouvons réellement apporter de la valeur. Cela signifie parfois dire non, proposer un périmètre plus restreint, ou recommander une étape préalable. C'est notre façon de rester un partenaire fiable.",
      statementFootnote: "Sousse, Tunisie — 35.83° N / 10.64° E",
      ctaTitle: ["FAISONS", "CONNAISSANCE."],
      ctaText:
        "Un projet en tête, une question, ou simplement l'envie de comprendre comment nous travaillons ? Écrivez-nous — nous répondons personnellement.",
      ctaPrimary: "Nous contacter",
    },
    contact: {
      metaTitle: "Contact — Parlons de votre projet",
      metaDescription:
        "Contactez Dev Hipsters à Sousse, Tunisie : +216 52 777 819, contact@devhipsters.tn. Téléphone, email, WhatsApp ou formulaire — nous répondons sous 1 à 2 jours ouvrés.",
      eyebrow: "Contact",
      titleLines: ["PARLONS DE", "VOTRE PROJET."],
      intro:
        "Un site à refondre, une campagne à structurer, un contenu à produire ? Décrivez-nous votre contexte. Nous revenons vers vous avec une première lecture du besoin — sans engagement.",
      channels: [
        { label: "Téléphone", value: "", hint: "Lun – Ven, 09h00 – 18h00" },
        { label: "Email", value: "", hint: "Réponse sous 1 à 2 jours ouvrés" },
        { label: "WhatsApp", value: "Discuter maintenant", hint: "Le plus rapide pour une question" },
      ],
      formTitle: "Formulaire de contact",
      stickyTitle: "Coordonnées",
      companyLabel: "Société",
      companyDirector: "Direction",
      addressLabel: "Adresse",
      addressValue: "Sousse, Tunisie",
      addressNote: "Sur rendez-vous",
      phoneLabel: "Téléphone",
      emailLabel: "Email",
      hoursLabel: "Horaires",
      helpTitle: "Vous préférez discuter ?",
      helpText:
        "Une question rapide se règle souvent mieux de vive voix. Écrivez-nous sur WhatsApp, nous répondons pendant les heures ouvrées.",
      helpCta: "Ouvrir WhatsApp",
      nextTitle: "Ce qui se passe ensuite",
      nextSteps: [
        "Nous lisons votre demande personnellement.",
        "Nous revenons vers vous sous 1 à 2 jours ouvrés.",
        "Si pertinent, nous planifions un premier échange.",
      ],
      form: {
        nameLabel: "Nom complet",
        namePlaceholder: "Votre nom",
        companyLabel: "Société",
        companyPlaceholder: "Nom de votre entreprise (optionnel)",
        emailLabel: "Email",
        emailPlaceholder: "vous@entreprise.tn",
        phoneLabel: "Téléphone",
        phonePlaceholder: "+216 __ ___ ___",
        serviceLabel: "Service souhaité",
        servicePlaceholder: "Sélectionner…",
        budgetLabel: "Budget",
        budgetOptional: "(optionnel)",
        budgetNone: "Non précisé",
        messageLabel: "Votre projet",
        messagePlaceholder:
          "Décrivez votre contexte, vos objectifs et votre échéance. Plus vous êtes précis, plus notre réponse sera utile.",
        messageHint: "20 caractères minimum.",
        consentPrefix:
          "J'accepte que mes informations soient utilisées pour répondre à ma demande, conformément à la",
        consentLink: "politique de confidentialité",
        consentSuffix: ".",
        submit: "Envoyer ma demande",
        submitting: "Envoi en cours…",
        responseNote: "Réponse sous 1 à 2 jours ouvrés.",
        privacyNote: "Vos données ne sont jamais revendues.",
        successTitle: "Demande envoyée",
        successOther: "Envoyer une autre demande",
        successWhatsapp: "Continuer sur WhatsApp",
        selectPrompt: "Sélectionner…",
        errors: {
          name: "Veuillez indiquer votre nom.",
          email: "Adresse email invalide.",
          phone: "Numéro de téléphone invalide.",
          service: "Veuillez sélectionner un service.",
          message: "Décrivez votre projet en au moins 20 caractères.",
          consent: "Merci d'accepter la politique de confidentialité.",
          generic: "Certains champs doivent être corrigés.",
          tooFast: "Envoi trop rapide. Merci de réessayer.",
          network:
            "Impossible de joindre le serveur. Vérifiez votre connexion ou écrivez-nous à contact@devhipsters.tn.",
        },
      },
    },
    legal: {
      metaTitle: "Mentions légales",
      eyebrow: "Informations légales",
      title: ["MENTIONS", "LÉGALES"],
      intro:
        "Informations relatives à l'éditeur et à l'exploitation du site devhipsters.tn.",
      updated: "Dernière mise à jour : décembre 2026",
      blocks: [
        {
          title: "Éditeur du site",
          body: [
            "Le site devhipsters.tn est édité par Dev Hipsters, société de droit tunisien dont le siège est situé à Sousse, Tunisie.",
            "Directeur de la publication : Mohamed Amine Knani.",
            "Contact : contact@devhipsters.tn — +216 52 777 819.",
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
      ],
    },
    privacy: {
      metaTitle: "Politique de confidentialité",
      eyebrow: "Confidentialité",
      title: ["POLITIQUE DE", "CONFIDENTIALITÉ"],
      intro: "Vos données servent à vous répondre. Rien d'autre.",
      updated: "Dernière mise à jour : décembre 2026",
      blocks: [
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
            "Pour exercer ces droits, écrivez à contact@devhipsters.tn ou appelez le +216 52 777 819.",
          ],
        },
      ],
    },
  },

  en: {
    home: {
      metaTitle: "Digital agency in Sousse, Tunisia — Web, marketing & content",
      metaDescription:
        "Dev Hipsters helps businesses grow through web development, digital transformation, digital marketing and content production. One partner, three areas of expertise.",
      heroEyebrow: "Digital agency · Sousse, Tunisia",
      heroDivisions: "Development · Marketing · Studio",
      heroTitleLines: ["WE BUILD", "DIGITAL", "EXPERIENCES"],
      heroAccent: "That move businesses forward.",
      heroParagraph:
        "From digital platforms and transformation to marketing strategy and visual storytelling, we help ambitious businesses turn ideas into real impact.",
      introEyebrow: "The agency",
      introTitleA: "More than a digital agency.",
      introTitleB: "Your growth partner.",
      introP1:
        "Dev Hipsters brings three disciplines together — technology, strategy and creation — within a single studio in Sousse. That proximity lets us think about a project as a whole rather than chopping it into isolated services.",
      introP2:
        "We work with companies that want to move: structuring their online presence, digitalising their operations, or giving their brand a visual expression that matches what they are building.",
      stats: [
        { value: "03", label: "Areas of expertise" },
        { value: "01", label: "Direct contact" },
        { value: "Sousse", label: "Where we're based" },
      ],
      marquee: [
        "Web development",
        "Digital transformation",
        "E-commerce",
        "Marketing strategy",
        "Social media",
        "Video production",
        "Brand content",
      ],
      servicesEyebrow: "3 areas, one team",
      servicesTitleA: "Our expertise",
      servicesTitleB: "built around your growth.",
      servicesIntro:
        "Three complementary divisions designed to work together. You can activate just one — or hand us the whole chain.",
      servicesAction: "Full overview",
      whyEyebrow: "Why Dev Hipsters",
      whyTitleLines: [
        "One partner.",
        "Three areas of expertise.",
        "Endless possibilities.",
      ],
      whyIntro:
        "We're not trying to tick every box in a service catalogue. We look for the combination that will actually move your business.",
      approachLabel: "Our method",
      approachTitleA: "Four steps.",
      approachTitleB: "No grey areas.",
      approachIntro:
        "A clear working framework, from the first conversation to post-delivery follow-up. At every stage you know where we stand and what you're getting.",
      approachOutro:
        "You have a project but no brief yet? That's normal — it's exactly where our method starts.",
      portfolioEyebrow: "Selected work",
      portfolioTitleA: "The work speaks.",
      portfolioTitleB: "The rest is decoration.",
      portfolioIntro:
        "Our case studies are being published progressively. This selection grows with each delivered project — check back soon, or ask us for a direct presentation.",
      portfolioHint: "Structure ready to be populated from",
      portfolioPlaceholder: "Slot available",
      ctaTitle: ["LET'S BUILD", "SOMETHING GREAT", "TOGETHER."],
      ctaPrimary: "Start a project",
      ctaSource: "Next step",
    },
    expertise: {
      metaTitle: "Our expertise — Web, marketing and content studio",
      metaDescription:
        "Three complementary divisions: web development and digital transformation, digital marketing and strategy, content studio. Discover Dev Hipsters' expertise in Sousse.",
      eyebrow: "Our expertise",
      title: ["THREE DISCIPLINES.", "ONE", "TEAM."],
      accent: "Pick one area of expertise — or combine them.",
      intro:
        "Web development, digital marketing and content production. Each division works autonomously, but together they deliver results none could reach alone.",
      overviewEyebrow: "Overview",
      overviewTitleA: "What we",
      overviewTitleB: "know how to do.",
      overviewIntro:
        "Browse the three areas below to understand the concrete scope of each area of expertise.",
      ctaTitle: ["NOT SURE", "WHERE TO START?", "THAT'S NORMAL."],
      ctaText:
        "Describe your situation in a few lines. We'll tell you which area of expertise to activate first — and what can wait.",
      ctaPrimary: "Ask my question",
      ctaEyebrow: "Guidance",
    },
    web: {
      metaTitle: "Web development & digital transformation in Tunisia",
      metaDescription:
        "Corporate websites, e-commerce, custom web applications and business process digitalisation. Dev Hipsters designs digital solutions built around Tunisian businesses, from Sousse.",
      eyebrow: "Technology",
      title: ["WEB DEVELOPMENT", "& DIGITAL", "TRANSFORMATION"],
      accent: "We don't ship websites. We build tools.",
      intro:
        "Corporate sites, online stores, business applications: every solution is designed around your real constraints. No prefabricated template, no decorative feature — a tool that serves your business every day.",
      imageAlt:
        "Glass panels etched with luminous circuitry, crossed by a streak of acid-green light",
      meta: [
        { label: "Based in", value: "Sousse, Tunisia" },
        { label: "Contact", value: "Direct" },
        { label: "Follow-up", value: "After delivery" },
      ],
      offeringsEyebrow: "What we build",
      offeringsTitleA: "Digital tools",
      offeringsTitleB: "designed around your business.",
      offeringsIntro:
        "Six families of solutions, one constant requirement: the tool adapts to your organisation, never the other way around.",
      offerings: [
        {
          title: "Corporate & showcase websites",
          text: "An online presence that reflects your standards. Clear architecture, structured content, performance and SEO considered from the first sketch.",
          detail: ["Institutional", "B2B", "Scalable"],
        },
        {
          title: "E-commerce & online stores",
          text: "Smooth purchase journeys, controlled catalogue management, payment options suited to the Tunisian market and a back office your team actually uses.",
          detail: ["Catalogue", "Payment", "Logistics"],
        },
        {
          title: "Custom web applications",
          text: "When no off-the-shelf tool matches how you work, we build the platform that fits your flows: client portal, internal tool, business application.",
          detail: ["Client portals", "Dashboards", "Internal tools"],
        },
        {
          title: "Industrial digital transformation",
          text: "We support industrial companies in digitalising their operations: production tracking, document management, traceability, reporting.",
          detail: ["Production", "Quality", "Traceability"],
        },
        {
          title: "Process digitalisation",
          text: "An end to shared spreadsheets and email approvals. We model your processes, then tool them to cut friction and errors.",
          detail: ["Workflows", "Approvals", "Automation"],
        },
        {
          title: "Tool & system integration",
          text: "CRM, ERP, invoicing, messaging, payments: we connect your existing tools so data flows instead of being re-entered by hand.",
          detail: ["API", "ERP / CRM", "Sync"],
        },
      ],
      statementLabel: "Our conviction",
      statementLines: ["A WEBSITE IS A TOOL.", "NOT A BROCHURE."],
      statementText:
        "A website should reduce your team's workload, shorten your sales cycle or win you visibility. If a feature does none of these, it has no place in the project.",
      statementFootnote: "Usage-driven design · Sousse, Tunisia",
      methodEyebrow: "Development method",
      methodTitleA: "A scoped project.",
      methodTitleB: "A deliverable you can expect.",
      methodIntro:
        "Four phases, validation points at every stage, and a written scope from day one. That's what keeps timelines and budgets from drifting.",
      method: [
        {
          phase: "Discovery",
          title: "Understand before proposing",
          text: "Workshops with your team, audit of what exists, mapping of needs. We formalise a written scope before a single line of code.",
        },
        {
          phase: "Design",
          title: "Design the tool, not just the screen",
          text: "Information architecture, user journeys, mockups, prototype. Every decision is validated — you see the product before it's built.",
        },
        {
          phase: "Build",
          title: "Build in iterations",
          text: "Development in functional blocks, staging environments, regular demos. No surprises at delivery.",
        },
        {
          phase: "Launch & follow-up",
          title: "Deliver, then stay",
          text: "Go-live, team training, technical follow-up and improvements. A site or a platform is maintained over time.",
        },
      ],
      techEyebrow: "Technologies & technical expertise",
      techTitle: "A stack chosen, never imposed.",
      techIntro:
        "We pick technologies based on your real needs: speed to launch, maintenance cost, in-house skills available, room to grow.",
      techLabel: "Stack & tools",
      tech: [
        { name: "Next.js", note: "High-performance web apps" },
        { name: "React", note: "Custom interfaces" },
        { name: "TypeScript", note: "Maintainable code" },
        { name: "Node.js", note: "APIs & services" },
        { name: "WordPress", note: "Editable websites" },
        { name: "Shopify", note: "Fast-to-launch commerce" },
        { name: "WooCommerce", note: "Controlled e-commerce" },
        { name: "PostgreSQL", note: "Structured data" },
        { name: "Tailwind CSS", note: "Coherent design system" },
        { name: "Vercel", note: "Hosting & CI/CD" },
        { name: "Stripe", note: "Online payments" },
        { name: "API & Webhooks", note: "System integrations" },
      ],
      ctaTitle: ["A WEB PROJECT", "TO SCOPE?"],
      ctaText:
        "A site to rebuild, a store to launch, a process to digitalise? Tell us about your situation in a few lines — together we'll find the most useful starting point.",
      ctaPrimary: "Discuss my web project",
    },
    marketing: {
      metaTitle: "Digital marketing & strategy in Tunisia",
      metaDescription:
        "Market research, marketing strategy, social media management, Meta Ads and Google Ads: Dev Hipsters builds a measurable digital presence for Tunisian businesses.",
      eyebrow: "Growth",
      title: ["DIGITAL MARKETING", "& STRATEGY"],
      accent: "Visibility without strategy only produces noise.",
      intro:
        "We help companies build a coherent online presence, grounded in their market and driven by data. From competitor analysis to campaign optimisation, every decision answers a business objective.",
      imageAlt:
        "Luminous acid-green data lines rising in successive planes over a charcoal background",
      meta: [
        { label: "Approach", value: "Data-driven" },
        { label: "Channels", value: "Organic + Paid" },
        { label: "Reporting", value: "Regular" },
      ],
      pillarsEyebrow: "Four pillars",
      pillarsTitleA: "Growth you",
      pillarsTitleB: "can steer.",
      pillarsIntro:
        "Digital marketing isn't a series of one-off actions. It's a system: four pillars that reinforce one another.",
      pillars: [
        {
          title: "Strategy",
          text: "A clear heading, deliberate priorities and measurable objectives. Without that, every action becomes an isolated expense.",
        },
        {
          title: "Consistency",
          text: "The same tone, the same quality, the same rhythm across every channel. Brand recognition is built through controlled repetition.",
        },
        {
          title: "Creativity",
          text: "Content that earns attention in a saturated feed. Creative doesn't mean gratuitous: every idea serves the objective.",
        },
        {
          title: "Measurement",
          text: "Indicators defined up front, regular tracking, decisions grounded in data rather than impressions.",
        },
      ],
      servicesEyebrow: "What we deliver",
      servicesTitleA: "From market analysis",
      servicesTitleB: "to campaign optimisation.",
      servicesIntro:
        "We can work across the whole chain or only on the link you're missing.",
      offerings: [
        {
          title: "Market research & competitors",
          text: "We analyse your market, your competitors and their digital presence before recommending anything. A strategy without a diagnosis is just a hunch.",
          detail: ["Benchmark", "Positioning", "Audience"],
        },
        {
          title: "Digital marketing audit",
          text: "A complete review of your channels: website, social media, advertising, content, SEO. You get a clear read on strengths and blind spots.",
          detail: ["Channels", "Content", "Conversion"],
        },
        {
          title: "Marketing strategy",
          text: "Objectives, audiences, messages, channels and calendar. A prioritised, realistic action plan tied to indicators you can track.",
          detail: ["Annual plan", "Prioritisation", "KPIs"],
        },
        {
          title: "Social media",
          text: "Managing your profiles, a coherent editorial line, community management and regular production. A presence that builds a brand, not just a feed.",
          detail: ["Facebook", "Instagram", "LinkedIn", "TikTok"],
        },
        {
          title: "Content & editorial planning",
          text: "We define formats, angles and publishing rhythm. Every piece has an objective: inform, persuade or convert.",
          detail: ["Editorial line", "Calendar", "Repurposing"],
        },
        {
          title: "Paid advertising",
          text: "Structured, targeted and tracked Meta Ads and Google Ads campaigns. We optimise budget continuously instead of letting it run idle.",
          detail: ["Meta Ads", "Google Ads", "Retargeting"],
        },
        {
          title: "Tracking & optimisation",
          text: "Dashboards, readable reports, concrete recommendations. We measure what matters: cost per lead, conversion rate, return on investment.",
          detail: ["Reporting", "Testing", "Iteration"],
        },
        {
          title: "Personal branding & thought leadership",
          text: "We help founders and experts build a coherent personal presence: positioning, content line, public speaking. A credible voice is built over time.",
          detail: ["Positioning", "Public speaking", "LinkedIn"],
        },
      ],
      statementLabel: "Our standard",
      statementLines: ["RESULTS", "THAT CAN BE MEASURED."],
      statementText:
        "We agree on the indicators that matter before launching anything. Visibility, traffic, leads, sales: every objective has a measure, and every measure has a decision.",
      statementFootnote: "Strategy · Content · Acquisition · Analytics",
      ctaTitle: ["YOUR PRESENCE", "DESERVES BETTER", "THAN CHANCE."],
      ctaText:
        "Want to structure your digital marketing, take back control of your social media or make your campaigns profitable? Let's start with a review.",
      ctaPrimary: "Request an audit",
      ctaEyebrow: "Let's talk strategy",
    },
    studio: {
      metaTitle: "Content studio & video production in Sousse",
      metaDescription:
        "Video production, short-form content, UGC, product photography and personal branding: Dev Hipsters is preparing a content studio for professionals and brands in Sousse, Tunisia.",
      eyebrow: "Content studio",
      title: ["YOUR IDEAS.", "OUR STUDIO.", "CONTENT THAT CONNECTS."],
      accent: "Your story deserves better than generic content.",
      intro:
        "We're preparing a production studio for professionals, entrepreneurs and brands: a space designed to create content that carries intent, from the first concept to final delivery.",
      imageAlt:
        "Production studio in preparation with a black cyclorama, lights and an acid-green LED strip",
      meta: [
        { label: "Studio status", value: "In preparation" },
        { label: "Bookings", value: "Open" },
        { label: "Based in", value: "Sousse, Tunisia" },
      ],
      noticeTitle: "Studio currently in preparation",
      noticeText:
        "The physical studio opens soon in Sousse. Production requests and session bookings are already open — we're scheduling projects ahead of the opening.",
      noticeCta: "Book a session",
      conceptEyebrow: "The concept",
      conceptTitleA: "A space designed",
      conceptTitleB: "for images.",
      conceptP1:
        "A content studio isn't a room with a camera in it. It's a controlled environment where light, sound and art direction serve a single message. That's what we're building in Sousse.",
      conceptP2:
        "The Dev Hipsters Studio will bring together a modular set, a neutral backdrop area, a dedicated product corner and a post-production suite. The goal: let brands and professionals in the region produce quality content without depending on abroad.",
      conceptChips: [
        "Modular set",
        "Neutral backdrop",
        "Product corner",
        "Post-production suite",
      ],
      imageAlt2:
        "Cinema camera silhouetted on a tripod, lit by acid-green light in a dark studio",
      imageAlt3:
        "Empty studio set lit by spotlights and a green LED strip",
      imageCaption: "Studio floor — opening soon",
      servicesEyebrow: "Production services",
      servicesTitleA: "From concept",
      servicesTitleB: "to final delivery.",
      servicesIntro:
        "A complete production chain you can mobilise in part or in full.",
      services: [
        {
          title: "Professional video shoots",
          text: "Multi-camera capture, controlled lighting, clean audio. We produce footage that stands up to international standards.",
          detail: ["Multi-cam", "Studio", "On location"],
        },
        {
          title: "Short-form content",
          text: "Reels, TikTok, Shorts: formats designed for the algorithm and for humans. Instant hook, controlled pacing, subtitles and cut-downs included.",
          detail: ["Reels", "TikTok", "Shorts"],
        },
        {
          title: "UGC production",
          text: "Authentic-feeling content that sits naturally inside your communication — without the over-polished ad effect.",
          detail: ["Testimonial", "Demo", "Lifestyle"],
        },
        {
          title: "Corporate & promotional films",
          text: "Company films, institutional videos, launch content. A narrative, an art direction, a carefully executed result.",
          detail: ["Brand film", "Institutional", "Launch"],
        },
        {
          title: "Product photo & video",
          text: "Packshots, styled scenes, product videos for e-commerce. Visuals that make the product desirable and ease the purchase decision.",
          detail: ["Packshot", "Lifestyle", "E-commerce"],
        },
        {
          title: "Personal branding",
          text: "For founders, consultants and entrepreneurs: a coherent image, regular content, a presence that inspires trust.",
          detail: ["Founders", "Consultants", "Experts"],
        },
        {
          title: "Interviews & podcast",
          text: "Multi-camera capture, dedicated audio, vertical cut-downs for social. One shoot, many pieces of content.",
          detail: ["Multi-cam", "Pro audio", "Clips"],
        },
        {
          title: "Editing & post-production",
          text: "Colour grading, editing, subtitling, graphics. We deliver broadcast-ready files, adapted to each platform.",
          detail: ["Grading", "Subtitles", "Formats"],
        },
        {
          title: "Motion design & storytelling",
          text: "Graphic animation, titling and explainer sequences that make a complex message instantly readable.",
          detail: ["Motion", "Titling", "Explainer"],
        },
      ],
      flowEyebrow: "How a production runs",
      flowTitle: "Four stages, one controlled result.",
      flow: [
        {
          title: "Concept & direction",
          text: "Understanding the brand, intentions, references and script. We define what the image must say before we shoot it.",
        },
        {
          title: "Pre-production",
          text: "Location scouting, shot lists, casting where needed, shooting plan and logistics. Nothing is improvised on the day.",
        },
        {
          title: "Shoot",
          text: "Crew, gear and light assembled. An organised set that respects the agreed schedule and budget.",
        },
        {
          title: "Post-production",
          text: "Editing, grading, sound, graphics and cut-downs. Delivered ready to publish, format by format.",
        },
      ],
      statementLabel: "Our approach to content",
      statementLines: ["AN IMAGE ISN'T", "A BACKDROP. IT'S", "AN ARGUMENT."],
      statementText:
        "Every shot must serve an intention. We don't produce video to fill an editorial calendar — we produce the images that make people understand who you are and why you deserve their trust.",
      statementFootnote: "Concept · Production · Post-production",
      ctaTitle: ["LET'S PLAN YOUR", "NEXT", "PRODUCTION."],
      ctaText:
        "Tell us about your video or photo project. We'll propose a format that fits your objective, your schedule and your budget — even before the studio officially opens.",
      ctaPrimary: "Book a session",
      ctaEyebrow: "Booking enquiry",
    },
    about: {
      metaTitle: "The agency — Technology and creativity, in Sousse",
      metaDescription:
        "Dev Hipsters is a multidisciplinary digital company based in Sousse, Tunisia, led by Mohamed Amine Knani. Technology, strategy and creation under one roof.",
      eyebrow: "The agency",
      title: ["TECHNOLOGY", "MEETS", "CREATIVITY."],
      accent: "A digital company, not a catalogue of services.",
      intro:
        "Dev Hipsters is a multidisciplinary digital company based in Sousse, Tunisia. We bring development, marketing strategy and content production into one structure, to support companies that want to move forward in practice.",
      imageAlt:
        "Dark, minimalist studio interior lit by a long acid-green strip light",
      meta: [
        { label: "Based in", value: "Sousse, Tunisia" },
        { label: "Led by", value: "M. A. Knani" },
        { label: "Areas", value: "Web · Marketing · Studio" },
      ],
      philosophyEyebrow: "Our philosophy",
      philosophyTitle: ["Technology", "in the service", "of meaning."],
      philosophyP1:
        "We created Dev Hipsters around a simple idea: companies don't need more suppliers, they need fewer middlemen and more coherence. A website, a campaign and a brand film that contradict each other deliver less than a single well-considered system.",
      philosophyP2:
        "That's why we brought together three disciplines that usually live apart. The developer understands the marketer's constraints. The creative knows the formats the platform rewards. And the strategist knows what the code makes measurable.",
      philosophyP3:
        "We work with rigour, without useless jargon, and with one obsession: that every deliverable genuinely serves your business. Sousse is our base — our field of action extends across Tunisia and beyond.",
      directorEyebrow: "Leadership",
      directorRole: "Managing Director — Dev Hipsters",
      directorName: "Mohamed Amine Knani",
      directorP1:
        "Mohamed Amine Knani leads Dev Hipsters and carries the company's multidisciplinary vision. His role: keep the three divisions talking to each other so every project is designed as a coherent whole, not a series of independent deliverables.",
      directorP2:
        "He personally follows projects from the scoping phase, arbitrates technical and creative choices, and remains the clients' direct contact throughout the collaboration.",
      directorPhotoNote: "Portrait coming soon",
      directorAlt:
        "Portrait of Mohamed Amine Knani, managing director of Dev Hipsters, arms crossed against a deep navy background",
      valuesEyebrow: "What sets us apart",
      valuesTitleA: "A method,",
      valuesTitleB: "not promises.",
      statementLabel: "Commitment",
      statementLines: [
        "WE'D RATHER",
        "DO ONE PROJECT WELL",
        "THAN TEN IN A HURRY.",
      ],
      statementText:
        "We choose the collaborations where we can genuinely add value. That sometimes means saying no, proposing a narrower scope, or recommending a prior step. It's how we stay a partner you can rely on.",
      statementFootnote: "Sousse, Tunisia — 35.83° N / 10.64° E",
      ctaTitle: ["LET'S", "GET ACQUAINTED."],
      ctaText:
        "A project in mind, a question, or simply curious how we work? Write to us — we answer personally.",
      ctaPrimary: "Contact us",
    },
    contact: {
      metaTitle: "Contact — Let's talk about your project",
      metaDescription:
        "Contact Dev Hipsters in Sousse, Tunisia: +216 52 777 819, contact@devhipsters.tn. Phone, email, WhatsApp or contact form — we reply within 1–2 business days.",
      eyebrow: "Contact",
      titleLines: ["LET'S TALK", "ABOUT YOUR PROJECT."],
      intro:
        "A site to rebuild, a campaign to structure, content to produce? Tell us about your situation. We'll come back with a first read on your needs — no strings attached.",
      channels: [
        { label: "Phone", value: "", hint: "Mon – Fri, 9:00 – 18:00" },
        { label: "Email", value: "", hint: "Reply within 1–2 business days" },
        { label: "WhatsApp", value: "Chat now", hint: "Fastest for a quick question" },
      ],
      formTitle: "Contact form",
      stickyTitle: "Details",
      companyLabel: "Company",
      companyDirector: "Led by",
      addressLabel: "Address",
      addressValue: "Sousse, Tunisia",
      addressNote: "By appointment",
      phoneLabel: "Phone",
      emailLabel: "Email",
      hoursLabel: "Opening hours",
      helpTitle: "Prefer to talk?",
      helpText:
        "A quick question is often better answered out loud. Message us on WhatsApp — we reply during business hours.",
      helpCta: "Open WhatsApp",
      nextTitle: "What happens next",
      nextSteps: [
        "We read your request personally.",
        "We get back to you within 1–2 business days.",
        "If relevant, we schedule an initial call.",
      ],
      form: {
        nameLabel: "Full name",
        namePlaceholder: "Your name",
        companyLabel: "Company",
        companyPlaceholder: "Your company name (optional)",
        emailLabel: "Email",
        emailPlaceholder: "you@company.com",
        phoneLabel: "Phone",
        phonePlaceholder: "+216 __ ___ ___",
        serviceLabel: "Service needed",
        servicePlaceholder: "Select…",
        budgetLabel: "Budget",
        budgetOptional: "(optional)",
        budgetNone: "Not specified",
        messageLabel: "Your project",
        messagePlaceholder:
          "Describe your context, your objectives and your timeline. The more precise you are, the more useful our answer.",
        messageHint: "20 characters minimum.",
        consentPrefix:
          "I agree that my information may be used to answer my request, in accordance with the",
        consentLink: "privacy policy",
        consentSuffix: ".",
        submit: "Send my request",
        submitting: "Sending…",
        responseNote: "Reply within 1–2 business days.",
        privacyNote: "Your data is never resold.",
        successTitle: "Request sent",
        successOther: "Send another request",
        successWhatsapp: "Continue on WhatsApp",
        selectPrompt: "Select…",
        errors: {
          name: "Please enter your name.",
          email: "Invalid email address.",
          phone: "Invalid phone number.",
          service: "Please select a service.",
          message: "Describe your project in at least 20 characters.",
          consent: "Please accept the privacy policy.",
          generic: "Some fields need correcting.",
          tooFast: "Submitted too quickly. Please try again.",
          network:
            "Couldn't reach the server. Check your connection or email us at contact@devhipsters.tn.",
        },
      },
    },
    legal: {
      metaTitle: "Legal notice",
      eyebrow: "Legal information",
      title: ["LEGAL", "NOTICE"],
      intro: "Information about the publisher and operation of devhipsters.tn.",
      updated: "Last updated: December 2026",
      blocks: [
        {
          title: "Publisher",
          body: [
            "The site devhipsters.tn is published by Dev Hipsters, a company incorporated under Tunisian law with its registered office in Sousse, Tunisia.",
            "Publication director: Mohamed Amine Knani.",
            "Contact: contact@devhipsters.tn — +216 52 777 819.",
          ],
        },
        {
          title: "Hosting",
          body: [
            "The site is hosted by a professional web hosting provider. Full host details are available on request at the contact address above.",
          ],
        },
        {
          title: "Intellectual property",
          body: [
            "All content on this site (text, visuals, brand identity, source code, structure) is the exclusive property of Dev Hipsters unless stated otherwise.",
            "Any reproduction, representation, modification or use, in whole or in part, without prior written permission is prohibited.",
          ],
        },
        {
          title: "Liability",
          body: [
            "Dev Hipsters strives to keep the information on this site accurate. Errors or omissions may nevertheless occur. Information is provided for guidance only and does not constitute a contractual commitment.",
            "Links to third-party sites do not engage the responsibility of Dev Hipsters as to their content.",
          ],
        },
        {
          title: "Content in progress",
          body: [
            "Some sections of the site present upcoming projects, reserved slots or a studio in preparation. These mentions are explicitly identified and do not constitute a binding commercial offer.",
          ],
        },
        {
          title: "Applicable law",
          body: [
            "This site is governed by Tunisian law. Any dispute relating to its use falls under the competent courts of Sousse, Tunisia.",
          ],
        },
      ],
    },
    privacy: {
      metaTitle: "Privacy policy",
      eyebrow: "Privacy",
      title: ["PRIVACY", "POLICY"],
      intro: "Your data is used to answer you. Nothing else.",
      updated: "Last updated: December 2026",
      blocks: [
        {
          title: "Data collected",
          body: [
            "The contact form only collects the information you choose to send us: name, company (optional), email address, phone number, service concerned, indicative budget (optional) and project description.",
            "No sensitive data is requested. No advertising profiling is carried out on this site.",
          ],
        },
        {
          title: "Purpose of processing",
          body: [
            "This information is used exclusively to answer your request, prepare a business conversation and, where relevant, issue a proposal.",
            "It is never resold, rented or shared with third parties for commercial purposes.",
          ],
        },
        {
          title: "Legal basis and retention",
          body: [
            "Processing is based on your consent, collected explicitly when you submit the form.",
            "Requests are kept for as long as needed to handle the business relationship, then archived or deleted.",
          ],
        },
        {
          title: "Sub-processors",
          body: [
            "Email delivery is handled by a professional email provider. That provider processes data solely on behalf of Dev Hipsters.",
            "The site may use a technical hosting service and, where applicable, an anti-bot service to protect the form.",
          ],
        },
        {
          title: "Cookies",
          body: [
            "This site does not use advertising cookies or third-party tracking by default. Only technical mechanisms strictly necessary for the site to function may be used.",
          ],
        },
        {
          title: "Your rights",
          body: [
            "You may at any time request access to, correction of, or deletion of the information you have sent us.",
            "To exercise these rights, write to contact@devhipsters.tn or call +216 52 777 819.",
          ],
        },
      ],
    },
  },
};

export type { Dictionary };
