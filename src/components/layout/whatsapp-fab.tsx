"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { siteCopy, whatsappUrl } from "@/content/site";
import type { Locale } from "@/i18n/config";

/** Floating WhatsApp conversion channel — appears after the hero. */
export function WhatsappFab({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(false);
  const t = siteCopy[locale];

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl(t.defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.cta.whatsapp}
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-0 overflow-hidden border border-lime/30 bg-ink-900/90 pl-3.5 pr-3.5 backdrop-blur-md transition-all duration-500 ease-editorial hover:border-lime hover:bg-lime hover:text-ink ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span className="flex h-11 items-center gap-2.5">
        <MessageCircle className="h-[1.05rem] w-[1.05rem] text-lime" aria-hidden />
        <span className="hidden font-display text-[0.68rem] uppercase tracking-[0.16em] text-bone sm:block">
          {t.cta.whatsapp}
        </span>
      </span>
    </a>
  );
}
