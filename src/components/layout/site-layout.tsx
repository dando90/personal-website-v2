import type { ReactNode } from "react";
import SiteFooter from "@/components/layout/site-footer";
import SiteHeader, { type SiteNavigation } from "@/components/layout/site-header";
import type { CommonContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";

export default function SiteLayout({
  locale,
  content,
  children,
  ...navigation
}: {
  locale: Locale;
  content: CommonContent;
  children: ReactNode;
} & SiteNavigation) {
  return (
    <>
      <SiteHeader locale={locale} content={content} {...navigation} />
      <main className="flex-1" id="top">
        {children}
      </main>
      <SiteFooter content={content.footer} nativeAnchor={!!navigation.onLocaleChange} />
    </>
  );
}
