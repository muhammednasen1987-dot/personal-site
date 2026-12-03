import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bot,
  Check,
  Globe,
  LayoutDashboard,
  MessageSquare,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, localePath, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const serviceIcons = [
  LayoutDashboard,
  Globe,
  MessageSquare,
  Bot,
] as const;

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const copy = t(raw);
  const s = copy.services;

  return (
    <article className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
      <header className="max-w-2xl">
        <p className="section-kicker">{s.kicker}</p>
        <h1 className="heading-page mt-2 text-foreground">{s.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
          {s.lead}
        </p>
      </header>

      {/* Services cards */}
      <ol className="mt-10 grid gap-6 md:grid-cols-2">
        {s.items.map((item, index) => {
          const Icon = serviceIcons[index % serviceIcons.length];
          return (
            <li
              key={item.id}
              id={item.id}
              className="surface-card flex h-full scroll-mt-24 flex-col p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="service-icon" aria-hidden="true">
                  <Icon className="size-[18px]" />
                </span>
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  {item.num}
                </span>
              </div>

              <h2 className="mt-4 font-heading text-xl font-bold leading-snug text-foreground">
                {item.title}
              </h2>

              <div className="mt-5 rounded-[10px] border border-border bg-surface-2/60 p-4">
                <h3 className="text-xs font-semibold text-accent-text">
                  {s.forWhoLabel}
                </h3>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-foreground">
                  {item.forWho}
                </p>
              </div>

              <div className="mt-5">
                <h3 className="text-xs font-semibold text-muted-foreground">
                  {s.deliverablesLabel}
                </h3>
                <ul className="mt-3 space-y-2.5 text-[0.92rem] leading-relaxed text-muted-foreground">
                  {item.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 size-4 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-6">
                <div className="border-t border-border pt-4">
                  {item.exampleSlug && item.exampleTitle ? (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        {s.exampleLabel}
                      </p>
                      <Link
                        href={localePath(raw, `/work/${item.exampleSlug}`)}
                        className="group mt-2 flex items-center justify-between gap-3 rounded-[10px] border border-primary-border bg-primary-soft/60 px-3.5 py-2.5 text-sm font-semibold text-accent-text transition-colors hover:bg-primary-soft"
                      >
                        <span className="leading-snug">
                          {item.exampleTitle}
                        </span>
                        <ArrowRight
                          className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  ) : (
                    <Link
                      href={localePath(raw, "/contact")}
                      className="group flex items-center justify-between gap-3 rounded-[10px] border border-border bg-surface-2/60 px-3.5 py-2.5 text-sm font-semibold text-accent-text transition-colors hover:border-border-strong hover:bg-surface-2"
                    >
                      <span>{s.discussService}</span>
                      <ArrowRight
                        className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="section-divider my-16" aria-hidden="true" />

      {/* FAQ + CTA */}
      <section>
        <div className="max-w-2xl">
          <p className="section-kicker">{s.faqKicker}</p>
          <h2 className="heading-section mt-2 text-foreground">{s.faqTitle}</h2>
          <p className="mt-3 text-[0.98rem] text-muted-foreground">
            {s.faqLead}
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
          <dl className="space-y-4">
            {s.faq.map((entry) => (
              <div key={entry.q} className="surface-card p-5 sm:p-6">
                <dt className="font-heading text-[1.04rem] font-semibold leading-snug text-foreground">
                  {entry.q}
                </dt>
                <dd className="mt-2 text-[0.93rem] leading-relaxed text-muted-foreground">
                  {entry.a}
                </dd>
              </div>
            ))}
          </dl>

          <aside className="cta-panel flex flex-col gap-5 p-6 sm:p-7">
            <div>
              <h3 className="heading-cta text-foreground">{s.ctaTitle}</h3>
              <p className="mt-2.5 text-[0.94rem] leading-relaxed text-muted-foreground">
                {s.ctaBody}
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <Link
                href={localePath(raw, "/contact")}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "w-full"
                )}
              >
                <span>{s.ctaButton}</span>
                <ArrowRight
                  className="size-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={localePath(raw, "/work")}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full"
                )}
              >
                {s.ctaSecondary}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </article>
  );
}
