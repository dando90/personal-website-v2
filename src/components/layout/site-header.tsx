"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import LocaleSwitcher, { LocaleSelect } from "@/components/layout/locale-switcher";
import type { CommonContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { localizedPath, navigationPages, type PageKey } from "@/lib/routes";

export type SiteNavigation =
  | { page: PageKey; onLocaleChange?: never }
  | { page?: never; onLocaleChange: (locale: Locale) => void };

export default function SiteHeader({
  locale,
  content,
  page,
  onLocaleChange,
}: {
  locale: Locale;
  content: CommonContent;
} & SiteNavigation) {
  const NavigationLink = onLocaleChange ? "a" : Link;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigationId = useId();
  const languageControl = onLocaleChange ? (
    <LocaleSelect locale={locale} label={content.nav.language} onChange={onLocaleChange} />
  ) : (
    <LocaleSwitcher locale={locale} label={content.nav.language} page={page} />
  );

  return (
    <header
      className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-5 sm:gap-y-2 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:py-6"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen && menuButton.current?.getClientRects().length) {
          setMenuOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <NavigationLink
        className="flex min-h-11 w-fit items-center rounded-sm text-sm font-semibold tracking-tight text-ink sm:text-base"
        href={localizedPath(locale, "home")}
        onClick={() => setMenuOpen(false)}
      >
        <span>Stefano Chiabrando<span className="text-brand">.</span></span>
      </NavigationLink>

      <div className="lg:hidden">{languageControl}</div>
      <button
        ref={menuButton}
        type="button"
        className="grid size-11 place-items-center rounded-lg border border-border bg-surface text-ink hover:border-brand sm:hidden"
        aria-label={menuOpen ? content.nav.closeMenu : content.nav.openMenu}
        aria-controls={navigationId}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg aria-hidden="true" focusable="false" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d={menuOpen ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      <nav
        id={navigationId}
        aria-label={content.nav.navigation}
        className={`${menuOpen ? "flex" : "hidden"} col-span-full flex-col gap-1 border-t border-border pt-2 text-sm font-medium text-secondary sm:flex sm:flex-row sm:justify-center sm:gap-1 sm:border-0 sm:pt-0 lg:col-span-1`}
      >
        {navigationPages.map((item) => (
          <NavigationLink
            className="flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 transition-colors hover:text-brand aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand lg:px-3"
            aria-current={page === item ? "page" : undefined}
            href={localizedPath(locale, item)}
            key={item}
            onClick={() => setMenuOpen(false)}
          >
            {content.nav[item]}
          </NavigationLink>
        ))}
      </nav>

      <div className="hidden justify-self-end lg:block">{languageControl}</div>
    </header>
  );
}
