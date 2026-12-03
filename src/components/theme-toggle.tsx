"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import {
  getServerThemeSnapshot,
  getStoredTheme,
  getThemeSnapshot,
  subscribeTheme,
  syncThemeColorMeta,
  toggleTheme,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({
  copy,
  showLabel = false,
  className,
}: {
  copy: Dictionary["nav"];
  showLabel?: boolean;
  className?: string;
}) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    const stored = getStoredTheme();
    if (stored) {
      syncThemeColorMeta(stored, true);
    }
  }, []);

  const ariaLabel =
    theme === "dark"
      ? copy.themeToLight
      : theme === "light"
        ? copy.themeToDark
        : copy.themeLabel;

  return (
    <button
      type="button"
      onClick={() => toggleTheme()}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={cn(
        "group inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card/85 text-foreground shadow-xs transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out-expo)] hover:border-primary-border hover:bg-surface-2 hover:text-accent-text active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100",
        showLabel ? "gap-2 px-3 text-xs font-semibold" : "w-9",
        className
      )}
    >
      <span
        className="relative inline-flex size-[17px] items-center justify-center"
        aria-hidden="true"
      >
        <Sun className="absolute size-[17px] rotate-90 scale-0 opacity-0 transition-[transform,opacity] duration-300 ease-[var(--ease-out-expo)] dark:rotate-0 dark:scale-100 dark:opacity-100 motion-reduce:transition-none" />
        <Moon className="absolute size-[17px] rotate-0 scale-100 opacity-100 transition-[transform,opacity] duration-300 ease-[var(--ease-out-expo)] dark:-rotate-90 dark:scale-0 dark:opacity-0 motion-reduce:transition-none" />
      </span>
      {showLabel ? (
        <>
          <span className="hidden dark:inline">{copy.themeLight}</span>
          <span className="inline dark:hidden">{copy.themeDark}</span>
        </>
      ) : null}
    </button>
  );
}
