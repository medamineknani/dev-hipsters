import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Atmosphere } from "@/components/ui/atmosphere";
import { defaultLocale, locales, localePath } from "@/i18n/config";
import { siteCopy } from "@/content/site";

/**
 * Global 404 boundary. The App Router gives this one file no access to route
 * params, so it shows the copy in both languages and links to each locale home.
 */
export default function NotFound() {
  return (
    <html lang={defaultLocale}>
      <body>
        <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
          <Atmosphere />
          <div className="shell relative">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-lime">
              404
            </span>

            {locales.map((l) => {
              const t = siteCopy[l].ui;
              return (
                <div key={l} className="mt-8">
                  <h1 className="display text-display-md text-bone">
                    {t.notFoundTitle}
                  </h1>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-bone-dim/65">
                    {t.notFoundText}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={localePath(l, "home")} className="btn btn-primary">
                      <span>
                        <ArrowLeft className="h-4 w-4" aria-hidden />
                        {t.backHome}
                      </span>
                    </Link>
                    <Link href={localePath(l, "contact")} className="btn btn-ghost">
                      <span>{siteCopy[l].cta.contactUs}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </body>
    </html>
  );
}
