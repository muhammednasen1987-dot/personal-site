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
        "inline-flex h-9 items-center border border-brass/30 bg-transparent",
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
              "inline-flex h-full items-center justify-center border-s border-brass/25 px-2.5 text-[0.76rem] tracking-wide transition-colors first:border-s-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
              isCurrent
                ? "bg-primary font-semibold text-primary-foreground"
                : "text-paper/85 hover:bg-brass/10 hover:text-brass"
            )}
          >
            {localeShortLabels[target]}
          </Link>
        );
      })}
    </div>
  );
}
