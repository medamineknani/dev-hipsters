import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "./globals.css";
import { site } from "@/content/site";
import { organizationSchema, localBusinessSchema, websiteSchema } from "@/lib/schema";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsappFab } from "@/components/layout/whatsapp-fab";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Dev Hipsters — Agence digitale à Sousse, Tunisie",
    template: "%s | Dev Hipsters",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "agence digitale Tunisie",
    "développement web Tunisie",
    "agence web Sousse",
    "marketing digital Tunisie",
    "gestion réseaux sociaux Tunisie",
    "création e-commerce Tunisie",
    "transformation digitale industrie Tunisie",
    "production vidéo Sousse",
    "création de contenu Tunisie",
  ],
  authors: [{ name: site.managingDirector, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
    languages: {
      "fr-TN": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "Dev Hipsters — Agence digitale à Sousse, Tunisie",
    description: site.description,
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Dev Hipsters — agence digitale à Sousse, Tunisie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Hipsters — Agence digitale à Sousse, Tunisie",
    description: site.description,
    images: ["/images/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" dir="ltr">
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsappFab />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              organizationSchema(),
              localBusinessSchema(),
              websiteSchema(),
            ]),
          }}
        />
      </body>
    </html>
  );
}
