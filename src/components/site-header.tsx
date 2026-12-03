"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import { LanguageToggle } from "@/components/language-toggle";
import { Mark } from "@/components/mark";
import {
  SPRING_SNAPPY,
  Stagger,
  StaggerItem,
  useMotionReduced,
} from "@/components/motion";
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

const SCROLL_THRESHOLD = 14;

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolledSnapshot(): boolean {
  return window.scrollY > SCROLL_THRESHOLD;
}

function getServerScrolledSnapshot(): boolean {
  return false;
}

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
  const reduced = useMotionReduced();
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrolledSnapshot,
    getServerScrolledSnapshot
  );

  return (
    <header className="pointer-events-none sticky top-0 z-40 h-[66px] sm:h-[74px]">
      <div
        data-scrolled={scrolled ? "true" : "false"}
        className={cn(
          "pointer-events-auto w-full border-b transition-[height,background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-[var(--ease-out-expo)] motion-reduce:transition-none",
          scrolled
            ? "header-scrolled h-[56px] backdrop-blur-xl sm:h-[62px]"
            : "h-[66px] border-transparent bg-transparent sm:h-[74px]"
        )}
      >
        <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href={localePath(locale, "/")}
            className="group inline-flex min-w-0 shrink-0 items-center gap-2.5 font-heading text-[1.02rem] font-bold tracking-[var(--heading-tracking)] text-foreground transition-opacity hover:opacity-95 sm:text-[1.05rem]"
            onClick={() => setOpen(false)}
          >
            <Mark className="size-8 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] motion-reduce:transition-none sm:size-[34px]" />
            <span className="truncate">{displayName(locale)}</span>
          </Link>

          <LayoutGroup id="primary-nav">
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
                  reduced={reduced}
                >
                  {copy.nav[item.key]}
                </NavLink>
              ))}
            </nav>
          </LayoutGroup>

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
              <span>{copy.nav.cta}</span>
              <ArrowRight
                className="size-3.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
            <Sheet open={open} onOpenChange={(nextOpen) => setOpen(nextOpen)}>
              <SheetTrigger
                className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card/85 text-foreground shadow-xs transition-[background-color,border-color,transform] duration-200 hover:border-primary-border hover:bg-surface-2 active:scale-95 motion-reduce:transition-none lg:hidden"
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
                  {open ? (
                    <Stagger
                      as="ul"
                      immediate
                      stagger={0.055}
                      delay={0.04}
                      className="flex flex-col gap-1"
                    >
                      {items.map((item) => {
                        const active = isActivePath(pathname, item.path);
                        return (
                          <StaggerItem
                            key={item.key}
                            as="li"
                            x={12}
                            y={0}
                            duration={0.36}
                            blur={false}
                          >
                            <Link
                              href={item.href}
                              aria-current={active ? "page" : undefined}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "block rounded-lg px-3.5 py-2.5 text-[0.98rem] transition-colors",
                                active
                                  ? "border border-primary-border/80 bg-primary-soft/80 font-semibold text-accent-text"
                                  : "font-medium text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                              )}
                            >
                              {copy.nav[item.key]}
                            </Link>
                          </StaggerItem>
                        );
                      })}
                      <StaggerItem
                        as="li"
                        x={12}
                        y={0}
                        duration={0.38}
                        blur={false}
                        className="mt-4"
                      >
                        <Link
                          href={localePath(locale, "/contact")}
                          onClick={() => setOpen(false)}
                          className={cn(
                            buttonVariants({
                              variant: "default",
                              size: "default",
                            }),
                            "w-full"
                          )}
                        >
                          <span>{copy.nav.cta}</span>
                          <ArrowRight
                            className="size-4 rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </Link>
                      </StaggerItem>
                    </Stagger>
                  ) : null}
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
      </div>
    </header>
  );
}

function NavLink({
  href,
  path,
  pathname,
  reduced,
  children,
}: {
  href: string;
  path: string;
  pathname: string;
  reduced: boolean;
  children: React.ReactNode;
}) {
  const active = isActivePath(pathname, path);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative z-10 rounded-lg px-3.5 py-1.5 text-[0.91rem] whitespace-nowrap transition-colors duration-200",
        active
          ? "font-semibold text-accent-text"
          : "font-medium text-muted-foreground hover:bg-surface-2/70 hover:text-foreground"
      )}
    >
      {active ? (
        <motion.span
          layoutId="active-nav-pill"
          transition={reduced ? { duration: 0 } : SPRING_SNAPPY}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 rounded-lg border border-primary-border/80 bg-primary-soft/85 shadow-xs"
        />
      ) : null}
      {children}
    </Link>
  );
}
