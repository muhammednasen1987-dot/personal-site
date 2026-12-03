import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bot,
  Globe,
  LayoutDashboard,
  MessageSquare,
} from "lucide-react";
import {
  Magnetic,
  Reveal,
  SpotlightCard,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, localePath, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { DeliverableChecklist, ServicesFaq } from "./services-interactive";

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
    <div>
      {/* Atmospheric Hero Header */}
      <section className="aurora-surface relative -mt-[66px] overflow-hidden border-b border-border/75 pt-[66px] sm:-mt-[74px] sm:pt-[74px]">
        <div className="aurora-layer" aria-hidden="true">
          <div className="aurora-orb aurora-orb-primary" />
          <div className="aurora-orb aurora-orb-secondary" />
        </div>
        <div className="grain-layer z-[1]" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <header className="max-w-3xl">
            <div
              className="motion-enter mb-5 flex flex-wrap items-center gap-2.5"
              style={{ "--enter-delay": "0ms" } as CSSProperties}
            >
              <span className="meta-tag">{s.kicker}</span>
              <span
                dir="ltr"
                className="inline-flex items-center rounded-lg border border-border bg-card/85 px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground backdrop-blur-xs"
              >
                01 — {String(s.items.length).padStart(2, "0")}
              </span>
            </div>

            <h1
              className="motion-enter heading-page text-foreground"
              style={{ "--enter-delay": "70ms" } as CSSProperties}
            >
              {s.title}
            </h1>

            <p
              className="motion-enter mt-4 max-w-2xl text-[clamp(1.02rem,1.35vw,1.14rem)] leading-relaxed text-pretty text-muted-foreground"
              style={{ "--enter-delay": "140ms" } as CSSProperties}
            >
              {s.lead}
            </p>
          </header>

          {/* Quick-jump Service Index Rail */}
          <nav
            aria-label={s.title}
            className="motion-enter mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
            style={{ "--enter-delay": "210ms" } as CSSProperties}
          >
            {s.items.map((item, idx) => {
              const Icon = serviceIcons[idx % serviceIcons.length];
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="group flex items-start gap-3 rounded-[10px] border border-border/90 bg-card/85 px-3.5 py-3 text-sm backdrop-blur-xs transition-[border-color,background-color,transform,box-shadow] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-primary-border hover:bg-card hover:shadow-[var(--shadow-card)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <span
                    dir="ltr"
                    className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-primary-border/80 bg-primary-soft font-mono text-[0.72rem] font-semibold text-accent-text transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    {item.num}
                  </span>
                  <span className="min-w-0 flex-1 line-clamp-2 text-[0.83rem] font-medium leading-snug text-foreground/90 transition-colors group-hover:text-foreground">
                    {item.title}
                  </span>
                  <Icon
                    className="mt-1 size-3.5 shrink-0 text-muted-foreground/70 transition-colors group-hover:text-accent-text"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      <article className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
        {/* Asymmetric 7/5 -> 5/7 Bento Grid */}
        <Stagger
          as="ol"
          stagger={0.075}
          className="grid gap-6 lg:grid-cols-12"
        >
          {s.items.map((item, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            const isWide = index === 0 || index === 3;
            const useSecondaryAccent = index === 1 || index === 3;

            return (
              <StaggerItem
                key={item.id}
                as="li"
                y={16}
                className={cn(
                  "flex",
                  isWide ? "lg:col-span-7" : "lg:col-span-5"
                )}
              >
                <SpotlightCard
                  as="article"
                  id={item.id}
                  className="group/card relative flex h-full w-full scroll-mt-24 flex-col p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8"
                >
                  {/* Top specular hairline */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-75 transition-opacity duration-300 group-hover/card:opacity-100",
                      useSecondaryAccent
                        ? "via-secondary-accent/70"
                        : "via-primary/70"
                    )}
                  />

                  {/* Subtle architectural mono index watermark */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute top-4 end-5 select-none font-mono text-6xl font-bold leading-none tracking-tighter",
                      useSecondaryAccent
                        ? "text-secondary-accent/[0.08] dark:text-secondary-accent/[0.11]"
                        : "text-primary/[0.07] dark:text-primary/[0.10]"
                    )}
                  >
                    <bdi dir="ltr">{item.num}</bdi>
                  </span>

                  <div className="relative z-10 flex h-full flex-col">
                    {/* Card top meta */}
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100",
                          useSecondaryAccent
                            ? "border-secondary-accent-border bg-secondary-accent-soft text-secondary-accent-text"
                            : "border-primary-border bg-primary-soft text-accent-text"
                        )}
                      >
                        <Icon className="size-[18px]" />
                      </span>
                      <span
                        dir="ltr"
                        className={cn(
                          "inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-xs font-semibold",
                          useSecondaryAccent
                            ? "border-secondary-accent-border bg-secondary-accent-soft/80 text-secondary-accent-text"
                            : "border-primary-border bg-primary-soft/80 text-accent-text"
                        )}
                      >
                        {item.num}
                      </span>
                    </div>

                    {/* Title & concise summary */}
                    <h2 className="mt-5 max-w-[26ch] font-heading text-[1.28rem] font-bold leading-snug tracking-[var(--heading-tracking)] text-foreground sm:text-[1.4rem]">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>

                    {/* Body: two-column editorial split on flagship 7-col cards, stacked on 5-col cards */}
                    <div
                      className={cn(
                        "mt-6 grid gap-5",
                        isWide && "md:grid-cols-[0.86fr_1.14fr] md:items-start md:gap-6"
                      )}
                    >
                      <div className="relative overflow-hidden rounded-[10px] border border-border bg-surface-2/65 p-4 ps-5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "pointer-events-none absolute inset-y-0 start-0 w-[3px]",
                            useSecondaryAccent
                              ? "bg-secondary-accent"
                              : "bg-primary"
                          )}
                        />
                        <h3
                          className={cn(
                            "text-xs font-semibold",
                            useSecondaryAccent
                              ? "text-secondary-accent-text"
                              : "text-accent-text"
                          )}
                        >
                          {s.forWhoLabel}
                        </h3>
                        <p className="mt-2 text-[0.9rem] leading-relaxed text-foreground/95">
                          {item.forWho}
                        </p>
                      </div>

                      <div>
                        <h3 className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                          <span>{s.deliverablesLabel}</span>
                          <span
                            aria-hidden="true"
                            className="h-px flex-1 bg-border/75"
                          />
                        </h3>
                        <DeliverableChecklist
                          items={item.deliverables}
                          accent={useSecondaryAccent ? "secondary" : "primary"}
                        />
                      </div>
                    </div>

                    {/* Bottom action link bar */}
                    <div className="mt-auto pt-7">
                      <div className="border-t border-border/80 pt-4">
                        {item.exampleSlug && item.exampleTitle ? (
                          <div>
                            <p className="text-xs font-medium text-muted-foreground">
                              {s.exampleLabel}
                            </p>
                            <Link
                              href={localePath(
                                raw,
                                `/work/${item.exampleSlug}`
                              )}
                              className={cn(
                                "btn-interactive group mt-2.5 flex items-center justify-between gap-3 rounded-[10px] border px-4 py-3 text-sm font-semibold transition-all duration-200",
                                useSecondaryAccent
                                  ? "border-secondary-accent-border bg-secondary-accent-soft/65 text-secondary-accent-text hover:bg-secondary-accent-soft"
                                  : "border-primary-border bg-primary-soft/65 text-accent-text hover:bg-primary-soft"
                              )}
                            >
                              <span className="leading-snug">
                                {item.exampleTitle}
                              </span>
                              <ArrowRight
                                className="size-4 shrink-0 rtl:rotate-180"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        ) : (
                          <Link
                            href={localePath(raw, "/contact")}
                            className="btn-interactive group flex items-center justify-between gap-3 rounded-[10px] border border-border-strong/75 bg-surface-2/70 px-4 py-3 text-sm font-semibold text-accent-text transition-colors hover:border-primary-border hover:bg-primary-soft/60"
                          >
                            <span>{s.discussService}</span>
                            <ArrowRight
                              className="size-4 shrink-0 rtl:rotate-180"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>

        <div className="section-divider my-16 sm:my-20" aria-hidden="true" />

        {/* FAQ Accordion + Sticky CTA */}
        <section>
          <Reveal as="div" y={16} className="max-w-2xl">
            <p className="section-kicker">{s.faqKicker}</p>
            <h2 className="heading-section mt-2.5 text-foreground">
              {s.faqTitle}
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
              {s.faqLead}
            </p>
          </Reveal>

          <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_22.5rem] lg:items-start">
            <Reveal y={16}>
              <ServicesFaq items={s.faq} />
            </Reveal>

            <Reveal y={16} delay={0.08} className="lg:sticky lg:top-24">
              <aside className="cta-panel grain-overlay flex flex-col gap-6 p-6 sm:p-7">
                <div className="relative z-10">
                  <span className="status-pill mb-4 text-xs">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{copy.home.status}</span>
                  </span>
                  <h3 className="heading-cta text-foreground">{s.ctaTitle}</h3>
                  <p className="mt-2.5 text-[0.94rem] leading-relaxed text-muted-foreground">
                    {s.ctaBody}
                  </p>
                </div>

                <div className="relative z-10 flex flex-col gap-2.5">
                  <Magnetic strength={0.18} maxOffset={6} className="w-full">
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
                  </Magnetic>
                  <Link
                    href={localePath(raw, "/work")}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "w-full"
                    )}
                  >
                    <span>{s.ctaSecondary}</span>
                    <ArrowRight
                      className="size-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </aside>
            </Reveal>
          </div>
        </section>
      </article>
    </div>
  );
}
