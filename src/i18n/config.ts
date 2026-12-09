/**
 * Configuration i18n — architecture prête pour EN / AR.
 *
 * Toutes les chaînes visibles vivent dans `src/content/*`. Pour activer une
 * nouvelle langue, dupliquez le dossier de contenu (ex. `content/en`), puis
 * branchez un segment de route `/[locale]` dans `src/app`.
 * La direction d'écriture est déduite de `localeDir`.
 */
export const locales = ["fr", "en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export const localeDir: Record<Locale, "ltr" | "rtl"> = {
  fr: "ltr",
  en: "ltr",
  ar: "rtl",
};

export const localeLabel: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
};

export const localizedPath = (locale: Locale, path: string) =>
  locale === defaultLocale ? path : `/${locale}${path}`;
