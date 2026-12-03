"use client";

import { useEffect } from "react";
import { t, type Locale } from "@/lib/i18n";

export function DocumentAttrs({ locale }: { locale: Locale }) {
  useEffect(() => {
    const copy = t(locale);
    const root = document.documentElement;
    root.lang = copy.htmlLang;
    root.dir = copy.dir;
  }, [locale]);

  return null;
}
