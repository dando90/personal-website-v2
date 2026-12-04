import Link from "next/link";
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

  return (
    <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-5 px-5 py-6 sm:px-8 lg:py-7">
      <NavigationLink
        className="w-full rounded-sm text-base font-semibold tracking-tight text-ink sm:w-auto"
        href={localizedPath(locale, "home")}
      >
        Stefano Chiabrando<span className="text-brand">.</span>
      </NavigationLink>

      <nav
        aria-label={content.nav.navigation}
        className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-secondary sm:flex-initial"
      >
        {navigationPages.map((item) => (
          <NavigationLink
            className="rounded-sm transition-colors hover:text-brand"
            aria-current={page === item ? "page" : undefined}
            href={localizedPath(locale, item)}
            key={item}
          >
            {content.nav[item]}
          </NavigationLink>
        ))}
      </nav>

      <div>
        {onLocaleChange ? (
          <LocaleSelect
            locale={locale}
            label={content.nav.language}
            onChange={onLocaleChange}
          />
        ) : (
          <LocaleSwitcher locale={locale} label={content.nav.language} page={page} />
        )}
      </div>
    </header>
  );
}
