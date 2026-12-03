import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Mark } from "@/components/mark";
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

  return (
    <footer className="mt-auto border-t border-border bg-background py-8 text-sm text-muted-foreground">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5">
              <Mark className="size-7" />
              <span className="font-heading text-[0.95rem] font-bold tracking-[var(--heading-tracking)] text-foreground">
                {displayName(locale)}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {copy.brand.place} · {copy.brand.field}
            </p>
          </div>
          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
            aria-label={copy.nav.footerNav}
          >
            {navItems(locale).map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {copy.nav[item.key]}
              </Link>
            ))}
            <a
              href={`mailto:${site.email}`}
              className="font-mono text-[0.82rem] font-medium text-accent-text underline-offset-4 hover:underline"
              dir="ltr"
            >
              {site.email}
            </a>
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.contact.whatsappAriaLabel}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text underline-offset-4 hover:underline"
              >
                <MessageCircle
                  className="size-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{copy.contact.whatsappLabel}</span>
              </a>
            ) : null}
          </nav>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5 text-xs text-muted-foreground">
          <span>{copy.footer.note}</span>
          <Link
            href={localePath(locale, "/work/wa-platform")}
            className="font-mono text-muted-foreground transition-colors hover:text-accent-text"
            dir="ltr"
          >
            {site.product}
          </Link>
        </div>
      </div>
    </footer>
  );
}
