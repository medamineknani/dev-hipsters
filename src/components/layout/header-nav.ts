import { siteCopy } from "@/content/site";
import { localePath, type Locale, type PageId } from "@/i18n/config";

export type NavChild = { label: string; href: string; description: string };
export type NavEntry = { label: string; href: string; page: PageId; children?: NavChild[] };

/** Construit la navigation localisée (libellés + URLs) pour une langue. */
export function buildNav(locale: Locale): NavEntry[] {
  const t = siteCopy[locale];
  return [
    { label: t.nav.home, href: localePath(locale, "home"), page: "home" },
    {
      label: t.nav.expertise,
      href: localePath(locale, "expertise"),
      page: "expertise",
      children: [
        {
          label: t.nav.web,
          href: localePath(locale, "web"),
          description: t.navDescriptions.web,
        },
        {
          label: t.nav.marketing,
          href: localePath(locale, "marketing"),
          description: t.navDescriptions.marketing,
        },
        {
          label: t.nav.studio,
          href: localePath(locale, "studio"),
          description: t.navDescriptions.studio,
        },
      ],
    },
    { label: t.nav.about, href: localePath(locale, "about"), page: "about" },
    { label: t.nav.contact, href: localePath(locale, "contact"), page: "contact" },
  ];
}
