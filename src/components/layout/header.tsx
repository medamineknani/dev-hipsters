"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { site, siteCopy, whatsappUrl } from "@/content/site";
import { localePath, type Locale } from "@/i18n/config";
import { buildNav } from "@/components/layout/header-nav";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { cn } from "@/lib/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

function isActive(pathname: string, href: string, children?: { href: string }[]) {
  const clean = pathname.replace(/\/$/, "") || "/";
  if (clean === href) return true;
  const isLocaleRoot = /^\/(fr|en)$/.test(href);
  if (!isLocaleRoot && clean.startsWith(`${href}/`)) return true;
  return children?.some((c) => clean === c.href || clean.startsWith(`${c.href}/`)) ?? false;
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = siteCopy[locale];
  const navigation = buildNav(locale);
  const homeHref = localePath(locale, "home");
  const contactHref = localePath(locale, "contact");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close overlays on route change
  useEffect(() => {
    setOpen(false);
    setDesktopOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDesktopOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openDesktop = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDesktopOpen(true);
  };
  const closeDesktop = () => {
    closeTimer.current = setTimeout(() => setDesktopOpen(false), 140);
  };

  return (
    <>
      {/* Skip link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-2 focus:font-display focus:text-xs focus:uppercase focus:tracking-widest focus:text-ink"
      >
        {t.ui.skipToContent}
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-editorial",
          scrolled
            ? "border-b border-white/[0.08] bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
          <Link
            href={homeHref}
            aria-label={`Dev Hipsters — ${t.nav.home}`}
            className="relative z-10 shrink-0"
          >
            <Logo />
          </Link>

          {/* Desktop nav */}
          <nav aria-label={t.ui.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => {
                const active = isActive(pathname, item.href, item.children);
                if (!item.children) {
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative flex items-center px-4 py-2 font-display text-[0.72rem] uppercase tracking-[0.16em] transition-colors duration-300",
                          active ? "text-lime" : "text-bone/70 hover:text-bone",
                        )}
                      >
                        {item.label}
                        {active && (
                          <motion.span
                            layoutId="nav-dot"
                            className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 bg-lime"
                            aria-hidden
                          />
                        )}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li
                    key={item.href}
                    className="relative"
                    onMouseEnter={openDesktop}
                    onMouseLeave={closeDesktop}
                  >
                    <button
                      type="button"
                      aria-expanded={desktopOpen}
                      aria-haspopup="true"
                      onClick={() => setDesktopOpen((v) => !v)}
                      className={cn(
                        "flex items-center gap-1.5 px-4 py-2 font-display text-[0.72rem] uppercase tracking-[0.16em] transition-colors duration-300",
                        active ? "text-lime" : "text-bone/70 hover:text-bone",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-3 w-3 transition-transform duration-300",
                          desktopOpen && "rotate-180",
                        )}
                        aria-hidden
                      />
                    </button>

                    <AnimatePresence>
                      {desktopOpen && (
                        <motion.div
                          initial={reduce ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, y: 8 }}
                          transition={{ duration: 0.28, ease: EASE }}
                          className="absolute left-0 top-full w-[22rem] pt-3"
                        >
                          <div className="overflow-hidden border border-white/[0.09] bg-ink-900/95 p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="group flex items-start justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-white/[0.04]"
                              >
                                <span>
                                  <span className="block font-display text-[0.82rem] uppercase tracking-[0.06em] text-bone group-hover:text-lime">
                                    {child.label}
                                  </span>
                                  <span className="mt-1 block text-[0.78rem] leading-snug text-muted">
                                    {child.description}
                                  </span>
                                </span>
                                <ArrowUpRight
                                  className="mt-1 h-3.5 w-3.5 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime"
                                  aria-hidden
                                />
                              </Link>
                            ))}
                            <Link
                              href={localePath(locale, "expertise")}
                              className="mt-1 flex items-center justify-between border-t border-white/[0.07] px-4 py-3 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted transition-colors hover:text-lime"
                            >
                              {t.cta.overview}
                              <ArrowUpRight className="h-3 w-3" aria-hidden />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher
              locale={locale}
              label={t.ui.languageSwitch}
              className="mr-1 hidden border-r border-white/10 pr-3 sm:flex"
            />
            <a
              href={whatsappUrl(t.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 px-3 py-2 font-display text-[0.7rem] uppercase tracking-[0.14em] text-bone/60 transition-colors hover:text-lime md:flex"
            >
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-lime" aria-hidden />
              {t.cta.whatsapp}
            </a>
            <Link
              href={contactHref}
              className="btn btn-primary !hidden !px-5 !py-3 md:!inline-flex"
            >
              <span>
                {t.cta.talk}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden strokeWidth={2} />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center border border-white/15 text-bone transition-colors hover:border-lime hover:text-lime lg:hidden"
              aria-label={t.ui.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} pathname={pathname} locale={locale} />
    </>
  );
}

function MobileMenu({
  open,
  onClose,
  pathname,
  locale,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  locale: Locale;
}) {
  const t = siteCopy[locale];
  const navigation = buildNav(locale);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.ui.mobileNav}
          className="fixed inset-0 z-[60] bg-ink lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div ref={panelRef} className="flex h-full flex-col">
            <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between">
              <Logo />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center border border-white/15 text-bone transition-colors hover:border-lime hover:text-lime"
                aria-label={t.ui.closeMenu}
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <nav
              aria-label={t.ui.mobileNav}
              className="shell flex-1 overflow-y-auto overscroll-contain pb-8 pt-6"
            >
              <ul className="divide-y divide-white/[0.07]">
                {navigation.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.5, ease: EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex items-baseline justify-between py-5"
                    >
                      <span
                        className={cn(
                          "display text-[2rem] leading-none",
                          isActive(pathname, item.href, item.children)
                            ? "text-lime"
                            : "text-bone",
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-[0.6rem] text-muted">
                        0{i + 1}
                      </span>
                    </Link>

                    {item.children && (
                      <ul className="pb-5 pl-1">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="flex items-center justify-between border-t border-white/[0.05] py-3.5 first:border-t-0"
                            >
                              <span className="text-[0.92rem] text-bone/75">
                                {child.label}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href={localePath(locale, "contact")}
                  onClick={onClose}
                  className="btn btn-primary w-full"
                >
                  <span>
                    {t.cta.talk}
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
                <a
                  href={whatsappUrl(t.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost w-full"
                >
                  <span>{t.cta.whatsapp}</span>
                </a>
              </div>

              <div className="mt-8 grid gap-1 border-t border-white/[0.07] pt-6 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                <a href={`tel:${site.phoneHref}`} className="py-1 hover:text-lime">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="py-1 hover:text-lime">
                  {site.email}
                </a>
                <span className="py-1">{t.address}</span>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <LanguageSwitcher
                  locale={locale}
                  label={t.ui.languageSwitch}
                  variant="stacked"
                />
              </div>
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
