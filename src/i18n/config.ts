/**
 * Configuration de localisation.
 *
 * Le site est bilingue FR/EN. Chaque page possède un identifiant stable
 * (`PageId`) et un slug propre à chaque langue : l'URL change, le contenu
 * et la route non.
 *
 * L'arabe est prévu dans l'architecture (`localeDir` gère déjà le RTL) mais
 * n'est pas activé : ajoutez "ar" à `locales`, sa traduction dans
 * `src/content/dictionaries.ts` et ses slugs ci-dessous.
 */
export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export const localeDir: Record<Locale, "ltr" | "rtl"> = { fr: "ltr", en: "ltr" };

/** Petits libellés d'accessibilité dépendants de la langue. */
export const localeA11y: Record<Locale, { breadcrumb: string; languageSwitch: string }> = {
  fr: { breadcrumb: "Fil d'Ariane", languageSwitch: "Changer de langue" },
  en: { breadcrumb: "Breadcrumb", languageSwitch: "Change language" },
};

/** Libellé court affiché dans le sélecteur de langue. */
export const localeShort: Record<Locale, string> = { fr: "FR", en: "EN" };

export const htmlLang: Record<Locale, string> = { fr: "fr-TN", en: "en" };

export const ogLocale: Record<Locale, string> = { fr: "fr_TN", en: "en_US" };

export const pageIds = [
  "home",
  "expertise",
  "web",
  "marketing",
  "studio",
  "about",
  "contact",
  "legal",
  "privacy",
] as const;

export type PageId = (typeof pageIds)[number];

/** Slug de chaque page, par langue. `""` = racine de la langue. */
export const slugs: Record<Locale, Record<PageId, string>> = {
  fr: {
    home: "",
    expertise: "expertises",
    web: "developpement-web",
    marketing: "marketing-digital",
    studio: "studio-contenu",
    about: "a-propos",
    contact: "contact",
    legal: "mentions-legales",
    privacy: "confidentialite",
  },
  en: {
    home: "",
    expertise: "expertise",
    web: "web-development",
    marketing: "digital-marketing",
    studio: "content-studio",
    about: "about",
    contact: "contact",
    legal: "legal-notice",
    privacy: "privacy",
  },
};

/** URL absolue (chemin) d'une page dans une langue donnée. */
export function localePath(locale: Locale, page: PageId): string {
  const slug = slugs[locale][page];
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}

/** Retrouve la page correspondant à un slug localisé (pour le sélecteur de langue). */
export function pageFromSlug(locale: Locale, slug: string): PageId | null {
  const entry = (Object.keys(slugs[locale]) as PageId[]).find(
    (id) => slugs[locale][id] === slug,
  );
  return entry ?? null;
}

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);
