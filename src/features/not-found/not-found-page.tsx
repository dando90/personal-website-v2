"use client";

import { useState } from "react";
import SiteLayout from "@/components/layout/site-layout";
import ButtonLink from "@/components/ui/button-link";
import PageSection from "@/components/ui/page-section";
import SectionHeading from "@/components/ui/section-heading";
import { commonCopy } from "@/content/common";
import { notFoundCopy, notFoundTitle } from "@/content/not-found";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/routes";

export default function NotFoundPage({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState(initialLocale);
  const copy = notFoundCopy[locale];

  function changeLocale(nextLocale: Locale) {
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale;
    document.title = notFoundTitle(nextLocale);
  }

  return (
    <SiteLayout locale={locale} content={commonCopy[locale]} onLocaleChange={changeLocale}>
      <PageSection headingId="not-found-title">
        <SectionHeading
          id="not-found-title"
          eyebrow={<span className="inline-block rounded-full bg-brand-soft px-2.5 py-1">404</span>}
          title={copy.title}
          description={copy.description}
        />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <ButtonLink href={localizedPath(locale, "home")} variant="primary" nativeAnchor>
            {copy.home}
          </ButtonLink>
          <a
            href={localizedPath(locale, "projects")}
            className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-brand underline underline-offset-4 hover:text-brand-hover"
          >
            {copy.projects}
          </a>
        </div>
      </PageSection>
    </SiteLayout>
  );
}
