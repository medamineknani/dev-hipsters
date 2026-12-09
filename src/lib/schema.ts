import { site, siteCopy } from "@/content/site";
import type { Locale } from "@/i18n/config";
import { htmlLang, localePath } from "@/i18n/config";

const sameAsPlaceholderNote: Record<Locale, string> = {
  fr: "Comptes sociaux et profils à renseigner dans src/content/site.ts (socials).",
  en: "Social accounts and profiles to be filled in src/content/site.ts (socials).",
};

export function organizationSchema(locale: Locale = "fr") {
  const copy = siteCopy[locale];
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/icon.svg`,
    image: `${site.url}/images/og.jpg`,
    description: copy.description,
    email: site.email,
    telephone: site.phone,
    founder: {
      "@type": "Person",
      name: site.managingDirector,
      jobTitle: locale === "fr" ? "Directeur associé" : "Managing Director",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: site.country,
    },
    areaServed: [
      { "@type": "Country", name: copy.countryName },
      { "@type": "City", name: "Sousse" },
      { "@type": "City", name: "Tunis" },
    ],
    knowsAbout: (locale === "fr"
      ? [
          "Développement web",
          "Transformation digitale",
          "E-commerce",
          "Marketing digital",
          "Production de contenu",
          "Production vidéo",
        ]
      : [
          "Web development",
          "Digital transformation",
          "E-commerce",
          "Digital marketing",
          "Content production",
          "Video production",
        ]),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.phone,
      email: site.email,
      availableLanguage: ["fr", "en", "ar"],
    },
    disambiguatingDescription: sameAsPlaceholderNote[locale],
  };
}

export function localBusinessSchema(locale: Locale = "fr") {
  const copy = siteCopy[locale];
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#localbusiness`,
    name: site.name,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: `${site.url}/images/og.jpg`,
    description: copy.shortDescription,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      postalCode: site.postalCode,
      addressCountry: site.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: 35.8256, longitude: 10.6084 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    parentOrganization: { "@id": `${site.url}/#organization` },
  };
}

export function websiteSchema(locale: Locale = "fr") {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: htmlLang[locale],
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  locale?: Locale;
}) {
  const locale = input.locale ?? "fr";
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: `${site.url}${input.path}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: siteCopy[locale].countryName },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${site.url}${localePath(locale, "contact")}`,
      servicePhone: site.phone,
    },
  };
}
