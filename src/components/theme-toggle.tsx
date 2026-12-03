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
        "inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border bg-card text-foreground shadow-xs transition-colors hover:border-border-strong hover:bg-surface-2",
        showLabel ? "gap-2 px-3 text-xs font-semibold" : "w-9",
        className
      )}
    >
      <Sun className="hidden size-[17px] dark:block" aria-hidden="true" />
      <Moon className="block size-[17px] dark:hidden" aria-hidden="true" />
      {showLabel ? (
        <>
          <span className="hidden dark:inline">{copy.themeLight}</span>
          <span className="inline dark:hidden">{copy.themeDark}</span>
        </>
      ) : null}
    </button>
  );
}
