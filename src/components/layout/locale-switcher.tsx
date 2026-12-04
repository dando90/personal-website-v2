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
    <label className="flex items-center gap-2 text-sm font-medium text-secondary">
      <span className="sr-only">{label}</span>
      <select
        aria-label={label}
        className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink transition-colors hover:border-brand focus-visible:outline-offset-2"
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
