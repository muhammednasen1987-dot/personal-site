"use client";

import { useEffect } from "react";
import { t, type Locale } from "@/lib/i18n";
import { applyTheme, resolveTheme } from "@/lib/theme";

export function DocumentAttrs({ locale }: { locale: Locale }) {
  useEffect(() => {
    const copy = t(locale);
    const root = document.documentElement;
    root.lang = copy.htmlLang;
    root.dir = copy.dir;
    applyTheme(resolveTheme(), false);
  }, [locale]);

  return null;
}
