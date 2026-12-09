import { notFound } from "next/navigation";
import { HomeView, meta as homeMeta } from "@/views/home";
import { ExpertiseView, meta as expertiseMeta } from "@/views/expertise";
import { WebDevelopmentView, meta as webMeta } from "@/views/web";
import { DigitalMarketingView, meta as marketingMeta } from "@/views/marketing";
import { ContentStudioView, meta as studioMeta } from "@/views/studio";
import { AboutView, meta as aboutMeta } from "@/views/about";
import { ContactView, meta as contactMeta } from "@/views/contact";
import { LegalNoticeView, meta as legalMeta } from "@/views/legal";
import { PrivacyView, meta as privacyMeta } from "@/views/privacy";
import {
  isLocale,
  pageFromSlug,
  slugs,
  type Locale,
  type PageId,
} from "@/i18n/config";
import type { Locale as LocaleType } from "@/i18n/config";

/**
 * One route serves every localized page: the (locale, slug) pair is resolved
 * against `src/i18n/config.ts`, so /fr/developpement-web and
 * /en/web-development render the same page component with their own copy.
 */
const views = {
  home: HomeView,
  expertise: ExpertiseView,
  web: WebDevelopmentView,
  marketing: DigitalMarketingView,
  studio: ContentStudioView,
  about: AboutView,
  contact: ContactView,
  legal: LegalNoticeView,
  privacy: PrivacyView,
} as const;

const metas = {
  home: homeMeta,
  expertise: expertiseMeta,
  web: webMeta,
  marketing: marketingMeta,
  studio: studioMeta,
  about: aboutMeta,
  contact: contactMeta,
  legal: legalMeta,
  privacy: privacyMeta,
} as const;

type RouteParams = { locale: string; slug?: string[] };

/** Resolve (locale, slug segments) into a page id, or null. */
function resolvePage(locale: LocaleType, segments?: string[]): PageId | null {
  if (!segments || segments.length === 0) return "home";
  if (segments.length > 1) return null;
  const page = pageFromSlug(locale, segments[0]);
  // `/fr` must not also answer to /fr/ (empty slug) — handled above
  return page;
}

export function generateStaticParams() {
  const params: { locale: string; slug?: string[] }[] = [];
  for (const locale of Object.keys(slugs) as LocaleType[]) {
    // Home
    params.push({ locale });
    for (const [page, slug] of Object.entries(slugs[locale])) {
      if (page === "home") continue;
      params.push({ locale, slug: [slug] });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const page = resolvePage(locale, slug);
  if (!page) return {};
  return metas[page](locale);
}

export default async function LocalizedPage({ params }: { params: Promise<RouteParams> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const page = resolvePage(locale, slug);
  if (!page) notFound();

  const View = views[page];
  return <View locale={locale} />;
}
