import type { Locale } from "@/lib/i18n";

export const site = {
  nameAr: "محمد نعسان",
  nameEn: "Muhammed Nasen",
  email: "syria4future@gmail.com",
  // TODO: Set the owner's WhatsApp number in international format without "+" or spaces
  // (e.g. "905XXXXXXXXX"). While empty, WhatsApp UI stays hidden across the site.
  whatsapp: "" as string,
  facebook: "https://www.facebook.com/hololtaqniya",
  facebookName: "حلول تقنية",
  product: "wa-platform",
  origin: "https://muhammednasen.com",
} as const;

export function whatsappHref(greeting: string): string | null {
  const digits = site.whatsapp.replace(/[^0-9]/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(greeting)}`;
}

export function displayName(locale: Locale) {
  return locale === "ar" ? site.nameAr : site.nameEn;
}
