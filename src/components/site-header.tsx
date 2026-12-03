"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { LanguageToggle } from "@/components/language-toggle";
import { Mark } from "@/components/mark";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { isActivePath, navItems } from "@/lib/nav";
import { displayName } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Dictionary;
}) {
  const pathname = usePathname() || "/";
  const items = navItems(locale);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brass/15 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={localePath(locale, "/")}
          className="flex min-w-0 items-center gap-3 text-paper"
          onClick={() => setOpen(false)}
        >
          <Mark className="size-9 shrink-0 text-brass" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[0.95rem] font-semibold">
              {displayName(locale)}
            </span>
            <span className="block truncate text-[0.68rem] text-paper-dim">
              {copy.brand.field}
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={copy.nav.primaryNav}
        >
          {items.map((item) => (
            <NavLink
              key={item.key}
              href={item.href}
              path={item.path}
              pathname={pathname}
            >
              {copy.nav[item.key]}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle
            locale={locale}
            copy={copy.nav}
            className="hidden sm:inline-flex"
          />
          <ThemeToggle copy={copy.nav} />
          <Sheet open={open} onOpenChange={(nextOpen) => setOpen(nextOpen)}>
            <SheetTrigger
              className="inline-flex size-10 items-center justify-center text-paper transition-colors hover:text-brass lg:hidden"
              aria-label={open ? copy.nav.close : copy.nav.menu}
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side={copy.dir === "rtl" ? "left" : "right"}
              closeLabel={copy.nav.close}
              className="border-brass/20 bg-popover p-0 text-popover-foreground"
            >
              <SheetHeader className="border-b border-brass/15 px-5 py-4">
                <SheetTitle className="flex items-center gap-2.5 text-base text-paper">
                  <Mark className="size-7 text-brass" />
                  <span>{displayName(locale)}</span>
                </SheetTitle>
              </SheetHeader>
              <nav
                className="flex-1 overflow-y-auto px-5 py-3"
                aria-label={copy.nav.mobileNav}
              >
                <ul className="flex flex-col">
                  {items.map((item) => {
                    const active = isActivePath(pathname, item.path);
                    return (
                      <li key={item.key}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "block border-b border-brass/10 py-3.5 text-lg transition-colors",
                            active ? "text-brass" : "text-paper hover:text-brass"
                          )}
                        >
                          {copy.nav[item.key]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="space-y-3 border-t border-brass/15 px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs tracking-wide text-paper-dim">
                    {copy.nav.languageLabel}
                  </span>
                  <LanguageToggle
                    locale={locale}
                    copy={copy.nav}
                    onSelect={() => setOpen(false)}
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs tracking-wide text-paper-dim">
                    {copy.nav.themeLabel}
                  </span>
                  <ThemeToggle copy={copy.nav} showLabel />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  path,
  pathname,
  children,
}: {
  href: string;
  path: string;
  pathname: string;
  children: React.ReactNode;
}) {
  const active = isActivePath(pathname, path);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "px-3 py-2 text-[0.92rem] transition-colors",
        active ? "text-brass" : "text-paper/80 hover:text-paper"
      )}
    >
      {children}
    </Link>
  );
}
