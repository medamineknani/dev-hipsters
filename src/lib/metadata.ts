import type { Metadata } from "next";
import { site, siteCopy } from "@/content/site";
import {
  htmlLang,
  localePath,
  locales,
  ogLocale,
  type Locale,
  type PageId,
} from "@/i18n/config";

/** URL absolue d'une page localisée. */
export const absoluteUrl = (locale: Locale, page: PageId) => `${site.url}${localePath(locale, page)}`;

/**
 * Métadonnées complètes d'une page : canonical propre à la langue,
 * alternates hreflang vers l'autre version, Open Graph et Twitter.
 */
export function buildMetadata({
  locale,
  page,
  title,
  description,
  image = "/images/og.jpg",
  imageAlt,
  noindex = false,
}: {
  locale: Locale;
  page: PageId;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
}): Metadata {
  const copy = siteCopy[locale];
  const canonical = localePath(locale, page);

  const languages: Record<string, string> = {};
  for (const l of locales) languages[htmlLang[l]] = localePath(l, page);
  languages["x-default"] = localePath(locales[0], page);

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      url: absoluteUrl(locale, page),
      siteName: site.name,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt ?? copy.tagline }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
