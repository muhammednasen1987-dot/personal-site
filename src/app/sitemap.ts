import type { MetadataRoute } from "next";
import { defaultLocale, localePath, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

const publicPaths = ["/", "/products", "/services", "/about", "/contact"] as const;

function absoluteUrl(locale: Locale, path: (typeof publicPaths)[number]) {
  const rel = localePath(locale, path);
  return rel === "/" ? `${site.origin}/` : `${site.origin}${rel}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.flatMap((path) => {
    const urls = Object.fromEntries(
      locales.map((locale) => [locale, absoluteUrl(locale, path)])
    ) as Record<Locale, string>;

    const languages = {
      ...urls,
      "x-default": urls[defaultLocale],
    };

    return locales.map((locale) => ({
      url: urls[locale],
      alternates: { languages },
    }));
  });
}
