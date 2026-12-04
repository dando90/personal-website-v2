import type { Metadata } from "next";
import { notFoundCopy, notFoundTitle } from "@/content/not-found";
import NotFoundPage from "@/features/not-found/not-found-page";
import { resolveLocale, type LocalizedPageProps } from "@/lib/localized-page";

export async function generateMetadata({ params }: LocalizedPageProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: notFoundTitle(locale),
    description: notFoundCopy[locale].description,
    robots: { index: false },
  };
}

export default async function ErrorDocument({ params }: LocalizedPageProps) {
  return <NotFoundPage initialLocale={await resolveLocale(params)} />;
}
