"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  locales,
  localeShortLabels,
  switchLocale,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({
  locale,
  copy,
  className,
  onSelect,
}: {
  locale: Locale;
  copy: Dictionary["nav"];
  className?: string;
  onSelect?: () => void;
}) {
  const pathname = usePathname() || "/";

  return (
    <div
      role="group"
      aria-label={copy.languageSwitcher}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md border border-border bg-surface-2 p-0.5",
        className
      )}
    >
      {locales.map((target) => {
        const isCurrent = target === locale;
        const href = switchLocale(target, pathname);
        const label = isCurrent
          ? `${copy.languages[target]} (${copy.languageCurrent})`
          : copy.switchTo[target];

        return (
          <Link
            key={target}
            href={href}
            hrefLang={target}
            lang={target}
            aria-current={isCurrent ? "true" : undefined}
            aria-label={label}
            onClick={onSelect}
            className={cn(
              "inline-flex min-w-7 items-center justify-center rounded-[6px] px-2 py-1 text-[0.78rem] font-semibold transition-colors",
              isCurrent
                ? "bg-card text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {localeShortLabels[target]}
          </Link>
        );
      })}
    </div>
  );
}
