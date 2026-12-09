"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import {
  isLocale,
  localePath,
  localeShort,
  locales,
  pageFromSlug,
  type Locale,
  type PageId,
} from "@/i18n/config";
import { cn } from "@/lib/cn";

/**
 * Sélecteur FR / EN. Conserve la page courante : /fr/contact -> /en/contact.
 */
export function LanguageSwitcher({
  locale,
  label,
  className,
  variant = "inline",
}: {
  locale: Locale;
  label: string;
  className?: string;
  variant?: "inline" | "stacked";
}) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const currentLocale = isLocale(segments[0] ?? "") ? (segments[0] as Locale) : locale;
  const slug = segments[1] ?? "";

  // Resolve the current page so the switch lands on the same content
  const page: PageId = pageFromSlug(currentLocale, slug) ?? "home";

  return (
    <div
      className={cn(
        "flex items-center gap-1",
        variant === "stacked" && "flex-col items-start gap-2",
        className,
      )}
      aria-label={label}
      role="group"
    >
      {variant === "stacked" && (
        <span className="flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-muted">
          <Languages className="h-3 w-3" aria-hidden />
          {label}
        </span>
      )}
      {locales.map((l) => {
        const active = l === currentLocale;
        return (
          <Link
            key={l}
            href={localePath(l, page)}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            className={cn(
              "px-1.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] transition-colors",
              active ? "text-lime" : "text-bone/45 hover:text-bone",
            )}
          >
            {localeShort[l]}
          </Link>
        );
      })}
    </div>
  );
}
