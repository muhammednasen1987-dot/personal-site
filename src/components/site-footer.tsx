"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { Mark } from "@/components/mark";
import { Reveal, useMotionReduced } from "@/components/motion";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { navItems } from "@/lib/nav";
import { displayName, site, whatsappHref } from "@/lib/site";

export function SiteFooter({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Dictionary;
}) {
  const waUrl = whatsappHref(copy.contact.whatsappGreeting);
  const reduced = useMotionReduced();
  const brandName = displayName(locale);

  function handleBackToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  }

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border/80 bg-background text-sm text-muted-foreground">
      {/* Top gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
      />
      {/* Subtle atmospheric top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 opacity-55 [background:radial-gradient(58%_100%_at_50%_0%,var(--hero-glow-1),transparent_72%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-4 pt-12 pb-8 sm:px-6 sm:pt-16">
        <Reveal as="div" y={14} amount={0.05}>
          <div className="grid gap-10 md:grid-cols-12 md:gap-8">
            {/* Brand Column */}
            <div className="flex flex-col gap-4 md:col-span-5">
              <Link
                href={localePath(locale, "/")}
                className="group inline-flex w-fit items-center gap-2.5 transition-opacity hover:opacity-90"
              >
                <Mark className="size-8 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                <span className="font-heading text-[1.04rem] font-bold tracking-[var(--heading-tracking)] text-foreground">
                  {brandName}
                </span>
              </Link>

              <p className="max-w-sm text-[0.92rem] leading-relaxed text-muted-foreground">
                {copy.brand.place} · {copy.brand.field}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="status-pill py-1 text-xs">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{copy.home.status}</span>
                </span>
                <Link
                  href={localePath(locale, "/work/wa-platform")}
                  dir="ltr"
                  className="btn-interactive inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/75 px-3 py-1 font-mono text-xs font-medium text-foreground/85 transition-colors hover:border-primary-border hover:bg-primary-soft/65 hover:text-accent-text"
                >
                  <span>{site.product}</span>
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-foreground">
                {copy.nav.primaryNav}
              </p>
              <nav
                aria-label={copy.nav.footerNav}
                className="mt-4 flex flex-col gap-2.5"
              >
                {navItems(locale).map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="group inline-flex w-fit items-center gap-2 text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-border-strong transition-colors group-hover:bg-primary"
                    />
                    <span>{copy.nav[item.key]}</span>
                  </Link>
                ))}
              </nav>
            </div>

            {/* Channels & Back-to-top Column */}
            <div className="flex flex-col justify-between gap-6 md:col-span-4">
              <div>
                <p className="text-xs font-semibold text-foreground">
                  {copy.contact.channelsTitle}
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="btn-interactive group inline-flex w-fit max-w-full items-center gap-2 text-accent-text underline-offset-4 hover:underline"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    <span
                      className="truncate font-mono text-[0.86rem] font-medium"
                      dir="ltr"
                    >
                      {site.email}
                    </span>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 opacity-75 transition-opacity group-hover:opacity-100 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </a>

                  {waUrl ? (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={copy.contact.whatsappAriaLabel}
                      className="btn-interactive group inline-flex w-fit items-center gap-2 text-[0.92rem] font-medium text-accent-text underline-offset-4 hover:underline"
                    >
                      <MessageCircle
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{copy.contact.whatsappLabel}</span>
                      <ArrowUpRight
                        className="size-3.5 shrink-0 opacity-75 transition-opacity group-hover:opacity-100 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}

                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-interactive group inline-flex w-fit items-center gap-1.5 text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>
                      {copy.about.facebookLabel} ·{" "}
                      <bdi dir="rtl">{site.facebookName}</bdi>
                    </span>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 text-accent-text rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleBackToTop}
                  aria-label={copy.footer.backToTop}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-[10px] border border-border bg-card/85 px-3.5 py-2 text-xs font-semibold text-foreground shadow-xs transition-[border-color,background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-primary-border hover:bg-primary-soft/65 hover:text-accent-text motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span>{copy.footer.backToTop}</span>
                  <ArrowUp
                    className="size-3.5 text-accent-text transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Monumental Brand Wordmark */}
          <div
            aria-hidden="true"
            className="mt-10 select-none overflow-hidden border-t border-border/70 pt-6 sm:mt-12 sm:pt-7"
          >
            <p className="bg-gradient-to-b from-foreground/[0.15] via-foreground/[0.08] to-transparent bg-clip-text py-1.5 text-center font-heading text-[clamp(2.1rem,8.4vw,6.2rem)] font-bold leading-[1.18] tracking-[var(--heading-tracking)] text-transparent dark:from-foreground/[0.17] dark:via-foreground/[0.085]">
              {brandName}
            </p>
          </div>

          {/* Bottom Legal / Honesty Meta Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5 text-xs text-muted-foreground">
            <span>{copy.footer.note}</span>
            <div className="flex flex-wrap items-center gap-3">
              <span>{copy.footer.rights}</span>
              <span aria-hidden="true" className="text-border-strong">
                ·
              </span>
              <Link
                href={localePath(locale, "/work/wa-platform")}
                className="font-mono text-muted-foreground transition-colors hover:text-accent-text"
                dir="ltr"
              >
                {site.product}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
