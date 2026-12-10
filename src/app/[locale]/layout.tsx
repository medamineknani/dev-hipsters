import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsappFab } from "@/components/layout/whatsapp-fab";
import { siteCopy } from "@/content/site";
import { htmlLang, isLocale, localeDir, locales, type Locale } from "@/i18n/config";
import {
  localBusinessSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = siteCopy[locale];
  return {
    // Pages set their own full titles; no template so they are not doubled up.
    title: `${t.tagline} — Dev Hipsters`,
    description: t.description,
    keywords:
      locale === "fr"
        ? [
            "agence digitale Tunisie",
            "développement web Tunisie",
            "agence web Sousse",
            "marketing digital Tunisie",
            "gestion réseaux sociaux Tunisie",
            "création e-commerce Tunisie",
            "transformation digitale industrie Tunisie",
            "production vidéo Sousse",
            "création de contenu Tunisie",
          ]
        : [
            "digital agency Tunisia",
            "web development Tunisia",
            "web agency Sousse",
            "digital marketing Tunisia",
            "social media management Tunisia",
            "e-commerce development Tunisia",
            "industrial digital transformation Tunisia",
            "video production Sousse",
            "content creation Tunisia",
          ],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const t = siteCopy[l];

  return (
    <html lang={htmlLang[l]} dir={localeDir[l]}>
      <body>
        <Header locale={l} />
        <main id="main">{children}</main>
        <Footer locale={l} />
        <WhatsappFab locale={l} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              organizationSchema(l),
              localBusinessSchema(l),
              websiteSchema(l),
            ]),
          }}
        />
      </body>
    </html>
  );
}
