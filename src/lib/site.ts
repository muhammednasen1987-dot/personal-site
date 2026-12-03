import type { Locale } from "@/lib/i18n";

export const site = {
  nameAr: "محمد نعسان",
  nameEn: "Muhammed Nasen",
  email: "syria4future@gmail.com",
  facebook: "https://www.facebook.com/hololtaqniya",
  facebookName: "حلول تقنية",
  product: "wa-platform",
  origin: "https://muhammednasen.com",
} as const;

export function displayName(locale: Locale) {
  return locale === "ar" ? site.nameAr : site.nameEn;
}
