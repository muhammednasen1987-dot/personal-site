import type { MetadataRoute } from "next";
import { localePath, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: locales.map((locale) => localePath(locale, "/")),
    },
    sitemap: `${site.origin}/sitemap.xml`,
    host: "muhammednasen.com",
  };
}
