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
        "inline-flex h-9 cursor-pointer items-center justify-center border border-brass/30 bg-transparent text-paper/85 transition-colors hover:border-brass hover:bg-brass/10 hover:text-brass focus-visible:outline-2 focus-visible:outline-ring",
        showLabel ? "gap-2 px-3 text-[0.76rem] tracking-wide" : "w-9",
        className
      )}
    >
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
      <Moon className="block size-4 dark:hidden" aria-hidden="true" />
      {showLabel ? (
        <>
          <span className="hidden dark:inline">{copy.themeLight}</span>
          <span className="inline dark:hidden">{copy.themeDark}</span>
        </>
      ) : null}
    </button>
  );
}
