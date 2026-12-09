import type { Locale } from "@/i18n/config";

/** Coordonnées — indépendantes de la langue. */
export const site = {
  name: "Dev Hipsters",
  legalName: "Dev Hipsters",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://devhipsters.tn",
  city: "Sousse",
  region: "Sousse",
  country: "TN",
  postalCode: "4000",
  managingDirector: "Mohamed Amine Knani",
  phone: "+216 52 777 819",
  phoneHref: "+21652777819",
  whatsapp: "21652777819",
  email: "contact@devhipsters.tn",
} as const;

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

type SiteCopy = {
  tagline: string;
  description: string;
  shortDescription: string;
  address: string;
  addressShort: string;
  hours: string;
  hoursShort: string;
  countryName: string;
  defaultWhatsappMessage: string;
  nav: {
    home: string;
    expertise: string;
    web: string;
    marketing: string;
    studio: string;
    about: string;
    contact: string;
  };
  navDescriptions: { web: string; marketing: string; studio: string };
  cta: {
    talk: string;
    startProject: string;
    contactUs: string;
    ourExpertise: string;
    overview: string;
    whatsapp: string;
    send: string;
    callUs: string;
    emailUs: string;
    bookSession: string;
    requestAudit: string;
  };
  /** Libellés partagés header, footer, formulaires, a11y. */
  ui: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    mainNav: string;
    mobileNav: string;
    breadcrumb: string;
    languageSwitch: string;
    switchTo: string;
    followUs: string;
    navigation: string;
    expertise: string;
    contact: string;
    studioBadge: string;
    studioPreparing: string;
    email: string;
    phone: string;
    address: string;
    hours: string;
    rights: string;
    notFoundEyebrow: string;
    notFoundTitle: string;
    notFoundText: string;
    backHome: string;
    loading: string;
  };
  socials: { label: string; href: string; handle: string }[];
};

export const siteCopy: Record<Locale, SiteCopy> = {
  fr: {
    tagline: "Agence digitale à Sousse, Tunisie",
    description:
      "Dev Hipsters est une agence digitale basée à Sousse, Tunisie. Développement web, transformation digitale, marketing et production de contenu : un seul partenaire pour faire avancer votre entreprise.",
    shortDescription:
      "Agence digitale pluridisciplinaire basée à Sousse, spécialisée en développement web, marketing digital et production de contenu.",
    address: "Sousse, Tunisie",
    addressShort: "Sousse — Tunisie",
    hours: "Lun – Ven, 09h00 – 18h00",
    hoursShort: "Lun – Ven, 09h–18h",
    countryName: "Tunisie",
    defaultWhatsappMessage:
      "Bonjour Dev Hipsters, je souhaite discuter d'un projet digital.",
    nav: {
      home: "Accueil",
      expertise: "Expertises",
      web: "Développement web",
      marketing: "Marketing digital",
      studio: "Studio de contenu",
      about: "Agence",
      contact: "Contact",
    },
    navDescriptions: {
      web: "Sites, e-commerce, plateformes métier",
      marketing: "Stratégie, social media, acquisition",
      studio: "Vidéo, photo, personal branding",
    },
    cta: {
      talk: "Parlons-en",
      startProject: "Démarrer un projet",
      contactUs: "Nous contacter",
      ourExpertise: "Nos expertises",
      overview: "Vue d'ensemble",
      whatsapp: "WhatsApp",
      send: "Envoyer ma demande",
      callUs: "Nous appeler",
      emailUs: "Nous écrire",
      bookSession: "Réserver une session",
      requestAudit: "Demander un audit",
    },
    ui: {
      skipToContent: "Aller au contenu",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      mainNav: "Navigation principale",
      mobileNav: "Navigation mobile",
      breadcrumb: "Fil d'Ariane",
      languageSwitch: "Langue",
      switchTo: "Switch to English",
      followUs: "Suivez-nous",
      navigation: "Navigation",
      expertise: "Expertises",
      contact: "Contact",
      studioBadge: "En préparation",
      studioPreparing: "Studio en cours de préparation",
      email: "Email",
      phone: "Téléphone",
      address: "Adresse",
      hours: "Horaires",
      rights: "Tous droits réservés.",
      notFoundEyebrow: "Erreur 404",
      notFoundTitle: "Cette page n'existe pas.",
      notFoundText:
        "Le lien est peut-être obsolète, ou l'adresse comporte une erreur. Revenons à ce que vous cherchiez.",
      backHome: "Retour à l'accueil",
      loading: "Chargement…",
    },
    socials: [
      { label: "Instagram", href: "#", handle: "@devhipsters" },
      { label: "LinkedIn", href: "#", handle: "/company/dev-hipsters" },
      { label: "Facebook", href: "#", handle: "/devhipsters" },
    ],
  },

  en: {
    tagline: "Digital agency in Sousse, Tunisia",
    description:
      "Dev Hipsters is a digital agency based in Sousse, Tunisia. Web development, digital transformation, marketing and content production — one partner to move your business forward.",
    shortDescription:
      "A multidisciplinary digital agency based in Sousse, specialising in web development, digital marketing and content production.",
    address: "Sousse, Tunisia",
    addressShort: "Sousse — Tunisia",
    hours: "Mon – Fri, 9:00 – 18:00",
    hoursShort: "Mon – Fri, 9am–6pm",
    countryName: "Tunisia",
    defaultWhatsappMessage:
      "Hello Dev Hipsters, I'd like to discuss a digital project.",
    nav: {
      home: "Home",
      expertise: "Expertise",
      web: "Web development",
      marketing: "Digital marketing",
      studio: "Content studio",
      about: "Agency",
      contact: "Contact",
    },
    navDescriptions: {
      web: "Websites, e-commerce, business platforms",
      marketing: "Strategy, social media, acquisition",
      studio: "Video, photography, personal branding",
    },
    cta: {
      talk: "Let's talk",
      startProject: "Start a project",
      contactUs: "Contact us",
      ourExpertise: "Our expertise",
      overview: "Overview",
      whatsapp: "WhatsApp",
      send: "Send my request",
      callUs: "Call us",
      emailUs: "Email us",
      bookSession: "Book a session",
      requestAudit: "Request an audit",
    },
    ui: {
      skipToContent: "Skip to content",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      mainNav: "Main navigation",
      mobileNav: "Mobile navigation",
      breadcrumb: "Breadcrumb",
      languageSwitch: "Language",
      switchTo: "Passer en français",
      followUs: "Follow us",
      navigation: "Navigation",
      expertise: "Expertise",
      contact: "Contact",
      studioBadge: "In preparation",
      studioPreparing: "Studio in preparation",
      email: "Email",
      phone: "Phone",
      address: "Address",
      hours: "Opening hours",
      rights: "All rights reserved.",
      notFoundEyebrow: "Error 404",
      notFoundTitle: "This page does not exist.",
      notFoundText:
        "The link may be outdated, or the address contains a typo. Let's get you back on track.",
      backHome: "Back to home",
      loading: "Loading…",
    },
    socials: [
      { label: "Instagram", href: "#", handle: "@devhipsters" },
      { label: "LinkedIn", href: "#", handle: "/company/dev-hipsters" },
      { label: "Facebook", href: "#", handle: "/devhipsters" },
    ],
  },
};
