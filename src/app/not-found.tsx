import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { defaultLocale, dictionary, localePath } from "@/lib/i18n";
import { displayName } from "@/lib/site";

export const metadata: Metadata = {
  title: `${dictionary[defaultLocale].notFound.title} · ${displayName(defaultLocale)}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center px-4 py-20 sm:px-6">
      <p className="section-kicker">404</p>
      <h1 className="heading-page mt-3 text-foreground">
        {dictionary.ar.notFound.title}
      </h1>
      <p className="mt-3 text-muted-foreground" dir="ltr">
        {dictionary.en.notFound.title} · {dictionary.tr.notFound.title}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={localePath("ar", "/")}
          className={buttonVariants({ variant: "default" })}
        >
          {dictionary.ar.notFound.home}
        </Link>
        <Link
          href={localePath("en", "/")}
          className={buttonVariants({ variant: "outline" })}
          lang="en"
        >
          {dictionary.en.notFound.home}
        </Link>
        <Link
          href={localePath("tr", "/")}
          className={buttonVariants({ variant: "outline" })}
          lang="tr"
        >
          {dictionary.tr.notFound.home}
        </Link>
      </div>
    </div>
  );
}
