"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { defaultLocale, isLocale, localePath, t } from "@/lib/i18n";
import { displayName } from "@/lib/site";

export function LocaleNotFound() {
  const params = useParams<{ locale?: string }>();
  const locale =
    typeof params?.locale === "string" && isLocale(params.locale)
      ? params.locale
      : defaultLocale;
  const copy = t(locale);
  const pageTitle = `${copy.notFound.title} · ${displayName(locale)}`;

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center px-4 py-20 sm:px-6">
      <p className="section-kicker">404</p>
      <h1 className="heading-page mt-3 text-foreground">
        {copy.notFound.title}
      </h1>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={localePath(locale, "/")}
          className={buttonVariants({ variant: "default" })}
        >
          {copy.notFound.home}
        </Link>
      </div>
    </div>
  );
}
