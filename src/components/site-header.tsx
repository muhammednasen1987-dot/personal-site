"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { LanguageToggle } from "@/components/language-toggle";
import { Mark } from "@/components/mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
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
    <header className="sticky top-0 z-40 border-b border-border bg-surface-header backdrop-blur-md">
      <div className="mx-auto flex min-h-[60px] max-w-[1160px] items-center justify-between gap-4 px-4 sm:min-h-[70px] sm:px-6">
        <Link
          href={localePath(locale, "/")}
          className="inline-flex min-w-0 shrink-0 items-center gap-2.5 font-heading text-[1.02rem] font-bold tracking-[var(--heading-tracking)] text-foreground transition-opacity hover:opacity-90 sm:text-[1.05rem]"
          onClick={() => setOpen(false)}
        >
          <Mark className="size-8 sm:size-[34px]" />
          <span className="truncate">{displayName(locale)}</span>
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
            className="hidden lg:inline-flex"
          />
          <ThemeToggle copy={copy.nav} />
          <Link
            href={localePath(locale, "/contact")}
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "hidden lg:inline-flex"
            )}
          >
            {copy.nav.cta}
          </Link>
          <Sheet open={open} onOpenChange={(nextOpen) => setOpen(nextOpen)}>
            <SheetTrigger
              className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border bg-card text-foreground shadow-xs transition-colors hover:border-border-strong hover:bg-surface-2 lg:hidden"
              aria-label={open ? copy.nav.close : copy.nav.menu}
            >
              <Menu className="size-[18px]" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side={copy.dir === "rtl" ? "left" : "right"}
              closeLabel={copy.nav.close}
              className="gap-0 border-border bg-popover p-0 text-popover-foreground"
            >
              <SheetHeader className="border-b border-border px-5 py-4">
                <SheetTitle className="flex items-center gap-2.5 pe-8">
                  <Mark className="size-8" />
                  <span className="truncate">{displayName(locale)}</span>
                </SheetTitle>
              </SheetHeader>
              <nav
                className="flex-1 overflow-y-auto px-4 py-4"
                aria-label={copy.nav.mobileNav}
              >
                <ul className="flex flex-col gap-1">
                  {items.map((item) => {
                    const active = isActivePath(pathname, item.path);
                    return (
                      <li key={item.key}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "block rounded-md px-3 py-2.5 text-[0.98rem] transition-colors",
                            active
                              ? "bg-surface-2 font-semibold text-foreground"
                              : "font-medium text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                          )}
                        >
                          {copy.nav[item.key]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-5">
                  <Link
                    href={localePath(locale, "/contact")}
                    onClick={() => setOpen(false)}
                    className={cn(
                      buttonVariants({ variant: "default", size: "default" }),
                      "w-full"
                    )}
                  >
                    {copy.nav.cta}
                  </Link>
                </div>
              </nav>
              <div className="space-y-3 border-t border-border px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-muted-foreground">
                    {copy.nav.languageLabel}
                  </span>
                  <LanguageToggle
                    locale={locale}
                    copy={copy.nav}
                    onSelect={() => setOpen(false)}
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-muted-foreground">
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
        "rounded-md px-3 py-1.5 text-[0.92rem] whitespace-nowrap transition-colors",
        active
          ? "bg-surface-2 font-semibold text-foreground"
          : "font-medium text-muted-foreground hover:bg-surface-2 hover:text-foreground"
      )}
    >
      {children}
    </Link>
  );
}
