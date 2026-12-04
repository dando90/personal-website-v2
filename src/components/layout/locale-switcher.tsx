"use client";

import type { ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import {
  localeNames,
  localePreferenceKey,
  locales,
  type Locale,
} from "@/lib/i18n";
import { localizedPath, type PageKey } from "@/lib/routes";

export default function LocaleSwitcher({
  locale,
  label,
  page,
}: {
  locale: Locale;
  label: string;
  page: PageKey;
}) {
  const router = useRouter();

  function changeLocale(nextLocale: Locale) {
    try {
      window.localStorage.setItem(localePreferenceKey, nextLocale);
    } catch {
      // Navigation still works when storage is unavailable.
    }

    document.documentElement.lang = nextLocale;
    router.push(localizedPath(nextLocale, page));
  }

  return <LocaleSelect locale={locale} label={label} onChange={changeLocale} />;
}

export function LocaleSelect({
  locale,
  label,
  onChange,
}: {
  locale: Locale;
  label: string;
  onChange: (locale: Locale) => void;
}) {
  function changeLocale(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = locales.find((value) => value === event.currentTarget.value);
    if (nextLocale) onChange(nextLocale);
  }

  return (
    <label className="relative flex min-h-11 items-center gap-1.5 rounded-lg border border-border bg-surface px-2 text-sm font-medium text-ink transition-colors hover:border-brand focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus sm:gap-2 sm:px-3">
      <svg aria-hidden="true" focusable="false" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
      </svg>
      <span aria-hidden="true" className="uppercase sm:hidden">{locale}</span>
      <span aria-hidden="true" className="hidden sm:inline">{localeNames[locale]}</span>
      <svg aria-hidden="true" focusable="false" className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 9 6 6 6-6" />
      </svg>
      <select
        aria-label={label}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
        value={locale}
        onChange={changeLocale}
      >
        {locales.map((option) => (
          <option key={option} value={option}>
            {localeNames[option]}
          </option>
        ))}
      </select>
    </label>
  );
}
