import type { Metadata } from "next";
import { LocaleNotFound } from "@/components/locale-not-found";
import { isLocale, t } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: t(locale).notFound.title,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function NotFound() {
  return <LocaleNotFound />;
}
