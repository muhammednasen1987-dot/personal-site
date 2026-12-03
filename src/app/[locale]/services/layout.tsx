import type { Metadata } from "next";
import { isLocale, localeAlternates, t } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = t(locale);
  return {
    title: copy.services.title,
    description: copy.services.metaDescription,
    alternates: localeAlternates(locale, "/services"),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
