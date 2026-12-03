"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { defaultLocale, isLocale, localePath, t } from "@/lib/i18n";

export function LocaleNotFound() {
  const params = useParams<{ locale?: string }>();
  const locale =
    typeof params?.locale === "string" && isLocale(params.locale)
      ? params.locale
      : defaultLocale;
  const copy = t(locale);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center px-4 py-20">
      <p className="kicker">404</p>
      <h1 className="display mt-3 text-4xl">{copy.notFound.title}</h1>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link href={localePath(locale, "/")} className="cta cta-primary">
          {copy.notFound.home}
        </Link>
      </div>
    </div>
  );
}
