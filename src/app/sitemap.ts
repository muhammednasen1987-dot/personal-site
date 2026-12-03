import type { MetadataRoute } from "next";
import { defaultLocale, localePath, locales, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const staticPaths = ["/", "/work", "/services", "/about", "/contact"] as const;

function absoluteUrl(locale: Locale, path: string) {
  const rel = localePath(locale, path);
  return rel === "/" ? `${site.origin}/` : `${site.origin}${rel}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const projectPaths = getProjects().map((project) => `/work/${project.slug}`);
  const allPaths = [...staticPaths, ...projectPaths];

  return allPaths.flatMap((path) => {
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
