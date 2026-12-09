import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { htmlLang, localePath, locales, pageIds, type PageId } from "@/i18n/config";

const priority: Record<PageId, number> = {
  home: 1,
  expertise: 0.9,
  web: 0.9,
  marketing: 0.9,
  studio: 0.85,
  about: 0.7,
  contact: 0.8,
  legal: 0.2,
  privacy: 0.2,
};

const changeFrequency: Record<PageId, "weekly" | "monthly" | "yearly"> = {
  home: "weekly",
  expertise: "monthly",
  web: "monthly",
  marketing: "monthly",
  studio: "monthly",
  about: "yearly",
  contact: "yearly",
  legal: "yearly",
  privacy: "yearly",
};

/** Every page in both languages, with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return locales.flatMap((locale) =>
    pageIds.map((page) => ({
      url: `${site.url}${localePath(locale, page)}`,
      lastModified: now,
      changeFrequency: changeFrequency[page],
      priority: priority[page],
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [htmlLang[l], `${site.url}${localePath(l, page)}`]),
        ),
      },
    })),
  );
}
