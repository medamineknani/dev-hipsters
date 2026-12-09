export const site = {
  name: "Dev Hipsters",
  legalName: "Dev Hipsters",
  tagline: "Agence digitale à Sousse, Tunisie",
  description:
    "Dev Hipsters est une agence digitale basée à Sousse, Tunisie. Développement web, transformation digitale, marketing et production de contenu : un seul partenaire pour faire avancer votre entreprise.",
  shortDescription:
    "Agence digitale pluridisciplinaire basée à Sousse, spécialisée en développement web, marketing digital et production de contenu.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://devhipsters.tn",
  locale: "fr_TN",
  city: "Sousse",
  region: "Sousse",
  country: "TN",
  countryName: "Tunisie",
  postalCode: "4000",
  address: "Sousse, Tunisie",
  managingDirector: "Mohamed Amine Knani",
  phone: "+216 52 777 819",
  phoneHref: "+21652777819",
  whatsapp: "21652777819",
  email: "contact@devhipsters.tn",
  hours: "Lun – Ven, 09h00 – 18h00",
} as const;

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${site.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

export const defaultWhatsappMessage =
  "Bonjour Dev Hipsters, je souhaite discuter d'un projet digital.";

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = NavItem & { children?: NavItem[] };

export const navigation: NavGroup[] = [
  { label: "Accueil", href: "/" },
  {
    label: "Expertises",
    href: "/expertises",
    children: [
      {
        label: "Développement web",
        href: "/developpement-web",
        description: "Sites, e-commerce, plateformes métier",
      },
      {
        label: "Marketing digital",
        href: "/marketing-digital",
        description: "Stratégie, social media, acquisition",
      },
      {
        label: "Studio de contenu",
        href: "/studio-contenu",
        description: "Vidéo, photo, personal branding",
      },
    ],
  },
  { label: "Agence", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

/** Liens sociaux — placeholders configurables, à remplacer par les comptes réels. */
export const socials = [
  { label: "Instagram", href: "#", handle: "@devhipsters" },
  { label: "LinkedIn", href: "#", handle: "/company/dev-hipsters" },
  { label: "Facebook", href: "#", handle: "/devhipsters" },
  { label: "Behance", href: "#", handle: "/devhipsters" },
];

export const legalLinks = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/confidentialite" },
];
