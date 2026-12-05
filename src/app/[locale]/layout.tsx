import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssistantLauncher } from "@/components/assistant/assistant-launcher";
import { DocumentAttrs } from "@/components/document-attrs";
import { MotionProvider, ScrollProgress } from "@/components/motion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";
import { displayName } from "@/lib/site";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const copy = t(raw);
  return {
    title: {
      default: copy.meta.title,
      template: `%s · ${displayName(raw)}`,
    },
    description: copy.meta.description,
    openGraph: {
      locale: copy.htmlLang,
      alternateLocale: locales.filter((l) => l !== raw),
      type: "website",
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const copy = t(locale);

  return (
    <MotionProvider>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang="${copy.htmlLang}";document.documentElement.dir="${copy.dir}";`,
        }}
      />
      <DocumentAttrs locale={locale} />
      <ScrollProgress />
      <SiteHeader locale={locale} copy={copy} />
      <main className="flex-1">{children}</main>
      <SiteFooter locale={locale} copy={copy} />
      <AssistantLauncher locale={locale} copy={copy.assistant} />
    </MotionProvider>
  );
}
