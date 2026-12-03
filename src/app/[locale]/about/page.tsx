import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  FileCheck2,
  Globe,
  Languages,
  Mail,
  MapPin,
  MonitorPlay,
  Target,
} from "lucide-react";
import {
  Magnetic,
  Marquee,
  Reveal,
  SpotlightCard,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, localePath, t } from "@/lib/i18n";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const TECH_STACK_BY_GROUP: Record<"interfaces" | "backend", readonly string[]> =
  {
    interfaces: ["Flutter", "Dart", "HTML", "CSS", "JavaScript"],
    backend: [
      "Python",
      "FastAPI",
      "Supabase",
      "PostgreSQL",
      "Row-Level Security",
      "WhatsApp Cloud API",
    ],
  };

const ALL_TECH_ITEMS = [
  ...TECH_STACK_BY_GROUP.interfaces.map((name) => ({
    name,
    group: "interfaces" as const,
  })),
  ...TECH_STACK_BY_GROUP.backend.map((name) => ({
    name,
    group: "backend" as const,
  })),
];

const REVERSED_TECH_ITEMS = [
  ...ALL_TECH_ITEMS.slice(5),
  ...ALL_TECH_ITEMS.slice(0, 5),
];

const principleIcons = [Target, FileCheck2, MonitorPlay, Globe] as const;

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const copy = t(raw);
  const a = copy.about;

  return (
    <div>
      {/* Editorial Atmospheric Hero */}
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
              <span className="meta-tag">{a.kicker}</span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card/85 px-2.5 py-1 text-xs font-medium text-muted-foreground backdrop-blur-xs">
                <MapPin className="size-3.5 text-accent-text" aria-hidden="true" />
                <span>{a.locationValue}</span>
              </span>
            </div>

            <h1
              className="motion-enter heading-page text-foreground"
              style={{ "--enter-delay": "70ms" } as CSSProperties}
            >
              {a.title}
            </h1>

            <p
              className="motion-enter mt-5 max-w-2xl border-s-2 border-primary/80 ps-5 text-[clamp(1.06rem,1.55vw,1.26rem)] leading-[1.7] text-pretty text-foreground/85"
              style={{ "--enter-delay": "140ms" } as CSSProperties}
            >
              {a.lead}
            </p>
          </header>
        </div>
      </section>

      <article className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
        {/* Editorial Narrative + Pull Quote + Sticky Profile Dossier */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <section className="space-y-7 lg:col-span-7">
            <Reveal as="div" y={14}>
              <div className="flex items-center gap-3">
                <h2 className="section-kicker shrink-0">{a.bioTitle}</h2>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-border/80"
                />
              </div>

              <p className="mt-5 text-[1.06rem] leading-[1.85] font-medium text-foreground">
                {a.p1}
              </p>
            </Reveal>

            {/* Editorial Pull Quote */}
            <Reveal as="div" y={16} delay={0.06}>
              <blockquote className="relative overflow-hidden rounded-[14px] border border-primary-border/80 bg-gradient-to-br from-primary-soft/60 via-card to-secondary-accent-soft/45 p-6 shadow-[var(--shadow-card)] sm:p-8">
                {/* Start-edge gradient accent rail */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 start-0 w-[3.5px] bg-gradient-to-b from-primary via-accent-text to-secondary-accent"
                />

                {/* Decorative typographic quote glyph */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 48 36"
                  fill="none"
                  className="pointer-events-none absolute bottom-3.5 end-5 h-8 w-10 text-primary/14 rtl:-scale-x-100 dark:text-primary/18"
                >
                  <path
                    d="M14.4 0C6.45 0 0 6.45 0 14.4V36h18V16.8H9.6c0-4.2 3.1-7.4 7.6-8.2L14.4 0zm28.8 0C35.25 0 28.8 6.45 28.8 14.4V36h18V16.8h-8.4c0-4.2 3.1-7.4 7.6-8.2L43.2 0z"
                    fill="currentColor"
                  />
                </svg>

                <p className="relative z-10 font-heading text-[clamp(1.1rem,1.65vw,1.34rem)] font-semibold leading-[1.68] text-foreground">
                  {a.p3}
                </p>

                <footer className="relative z-10 mt-5 flex flex-wrap items-center gap-2 border-t border-border/70 pt-4 text-xs font-medium text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="font-semibold text-foreground">{a.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span>{a.modeValue}</span>
                </footer>
              </blockquote>
            </Reveal>

            <Reveal as="div" y={14} delay={0.1}>
              <p className="text-[1.01rem] leading-[1.85] text-muted-foreground">
                {a.p2}
              </p>
            </Reveal>
          </section>

          {/* Sticky Quick-Profile Dossier */}
          <Reveal
            as="aside"
            y={16}
            delay={0.08}
            className="lg:sticky lg:top-24 lg:col-span-5"
          >
            <SpotlightCard as="div" className="relative p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/65 to-transparent"
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="section-kicker">{a.profileTitle}</h2>
                  <span className="status-pill py-1 text-xs">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{copy.home.status}</span>
                  </span>
                </div>

                <dl className="mt-5 divide-y divide-border/75 rounded-[10px] border border-border bg-surface-2/45">
                  <div className="flex items-start gap-3.5 px-4 py-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary-border/80 bg-primary-soft text-accent-text"
                    >
                      <MapPin className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-muted-foreground">
                        {a.locationLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-foreground">
                        {a.locationValue}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 px-4 py-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-secondary-accent-border/80 bg-secondary-accent-soft text-secondary-accent-text"
                    >
                      <Languages className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-muted-foreground">
                        {a.languagesLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-foreground">
                        {a.languagesValue}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 px-4 py-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary-border/80 bg-primary-soft text-accent-text"
                    >
                      <Compass className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-muted-foreground">
                        {a.modeLabel}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-foreground">
                        {a.modeValue}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-5 border-t border-border/80 pt-5">
                  <h3 className="text-xs font-semibold text-muted-foreground">
                    {a.linksTitle}
                  </h3>
                  <div className="mt-3 space-y-2">
                    <a
                      href={`mailto:${site.email}`}
                      className="btn-interactive group flex items-center justify-between gap-2.5 rounded-[10px] border border-border bg-background/80 px-3.5 py-2.5 text-sm font-medium text-accent-text transition-colors hover:border-primary-border hover:bg-primary-soft/55"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Mail className="size-4 shrink-0" aria-hidden="true" />
                        <span className="truncate font-mono text-[0.86rem]" dir="ltr">
                          {site.email}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-3.5 shrink-0 opacity-75 transition-opacity group-hover:opacity-100 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href={site.facebook}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="btn-interactive group flex items-center justify-between gap-2.5 rounded-[10px] border border-border bg-background/80 px-3.5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary-border hover:bg-primary-soft/55 hover:text-accent-text"
                    >
                      <span className="truncate">
                        {a.facebookLabel} ·{" "}
                        <bdi dir="rtl">{site.facebookName}</bdi>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-accent-text rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        <div className="section-divider my-16 sm:my-20" aria-hidden="true" />

        {/* How I work — Editorial Numbered Principle Cards */}
        <section>
          <Reveal as="div" y={16} className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker">{a.howKicker}</p>
              <h2 className="heading-section mt-2.5 text-foreground">
                {a.howTitle}
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
                {a.howLead}
              </p>
            </div>
            <span
              dir="ltr"
              className="hidden self-end rounded-lg border border-border bg-surface-2/70 px-3 py-1 font-mono text-xs font-medium text-muted-foreground sm:inline-flex"
            >
              01 — {String(a.principles.length).padStart(2, "0")}
            </span>
          </Reveal>

          <Stagger
            as="ol"
            stagger={0.075}
            className="mt-9 grid gap-5 sm:grid-cols-2"
          >
            {a.principles.map((item, idx) => {
              const Icon = principleIcons[idx % principleIcons.length];
              const secondaryTint = idx % 2 === 1;
              return (
                <StaggerItem key={item.num} as="li" y={16} className="flex">
                  <SpotlightCard
                    as="article"
                    className="group/p relative flex h-full w-full flex-col p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7"
                  >
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/p:opacity-100",
                        secondaryTint
                          ? "via-secondary-accent/70"
                          : "via-primary/70"
                      )}
                    />

                    {/* Architectural oversized numeral */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute top-4 end-5 select-none font-mono text-5xl font-bold leading-none tracking-tighter",
                        secondaryTint
                          ? "text-secondary-accent/[0.09] dark:text-secondary-accent/[0.12]"
                          : "text-primary/[0.08] dark:text-primary/[0.11]"
                      )}
                    >
                      <bdi dir="ltr">{item.num}</bdi>
                    </span>

                    <div className="relative z-10 flex h-full flex-col">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "inline-flex size-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/p:scale-105 motion-reduce:transition-none motion-reduce:group-hover/p:scale-100",
                            secondaryTint
                              ? "border-secondary-accent-border bg-secondary-accent-soft text-secondary-accent-text"
                              : "border-primary-border bg-primary-soft text-accent-text"
                          )}
                        >
                          <Icon className="size-4" />
                        </span>
                        <span
                          dir="ltr"
                          className={cn(
                            "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-semibold",
                            secondaryTint
                              ? "border-secondary-accent-border bg-secondary-accent-soft/80 text-secondary-accent-text"
                              : "border-primary-border bg-primary-soft/80 text-accent-text"
                          )}
                        >
                          {item.num}
                        </span>
                      </div>

                      <h3 className="mt-5 font-heading text-[1.12rem] font-bold leading-snug text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[0.94rem] leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>

        <div className="section-divider my-16 sm:my-20" aria-hidden="true" />

        {/* Technologies I use — Interactive Marquee + Categorized Ledger */}
        <section>
          <Reveal
            as="div"
            y={16}
            className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-2xl">
              <p className="section-kicker">{a.techKicker}</p>
              <h2 className="heading-section mt-2.5 text-foreground">
                {a.techTitle}
              </h2>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
                {a.techLead}
              </p>
            </div>
            <Link
              href={localePath(raw, "/work")}
              className="btn-interactive inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              <span>{a.techWorkLink}</span>
              <ArrowRight
                className="size-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          {/* Dual-row kinetic Marquee showcase */}
          <Reveal as="div" y={16} delay={0.05} className="mt-8">
            <div className="surface-card relative overflow-hidden py-6 sm:py-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-primary/65 to-transparent"
              />

              <div className="space-y-3.5">
                <Marquee
                  duration={32}
                  gap={12}
                  ariaLabel={a.techTitle}
                  className="px-2"
                >
                  {ALL_TECH_ITEMS.map((tech) => (
                    <span
                      key={tech.name}
                      dir="ltr"
                      className={cn(
                        "inline-flex items-center gap-2 rounded-[10px] border px-4 py-2 font-mono text-[0.86rem] font-medium transition-colors duration-200",
                        tech.group === "interfaces"
                          ? "border-primary-border/80 bg-primary-soft/65 text-accent-text hover:border-primary hover:bg-primary-soft"
                          : "border-secondary-accent-border/80 bg-secondary-accent-soft/70 text-secondary-accent-text hover:border-secondary-accent hover:bg-secondary-accent-soft"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1.5 rounded-full",
                          tech.group === "interfaces"
                            ? "bg-primary"
                            : "bg-secondary-accent"
                        )}
                      />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </Marquee>

                <Marquee
                  duration={38}
                  gap={12}
                  reverse
                  className="px-2 motion-reduce:hidden"
                >
                  {REVERSED_TECH_ITEMS.map((tech) => (
                    <span
                      key={`rev-${tech.name}`}
                      dir="ltr"
                      aria-hidden="true"
                      className="inline-flex items-center gap-2 rounded-[10px] border border-border bg-surface-2/70 px-4 py-2 font-mono text-[0.84rem] font-medium text-foreground/85"
                    >
                      <span
                        className={cn(
                          "size-1.5 rounded-full opacity-75",
                          tech.group === "interfaces"
                            ? "bg-primary"
                            : "bg-secondary-accent"
                        )}
                      />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </Marquee>
              </div>
            </div>
          </Reveal>

          {/* Categorized Tech Groups Ledger */}
          <Stagger
            as="div"
            stagger={0.075}
            className="mt-5 grid gap-5 md:grid-cols-2"
          >
            {a.techGroups.map((group) => {
              const list = TECH_STACK_BY_GROUP[group.id];
              const isBackend = group.id === "backend";
              return (
                <StaggerItem key={group.id} y={14} className="flex">
                  <SpotlightCard
                    as="div"
                    className="flex h-full w-full flex-col p-6"
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-heading text-[1.02rem] font-semibold text-foreground">
                          {group.title}
                        </h3>
                        <span
                          dir="ltr"
                          className="font-mono text-xs font-medium text-muted-foreground"
                        >
                          {String(list.length).padStart(2, "0")}
                        </span>
                      </div>
                      <ul className="mt-4 flex flex-wrap items-center gap-2">
                        {list.map((tech) => (
                          <li
                            key={tech}
                            dir="ltr"
                            className={cn(
                              "inline-flex items-center rounded-lg border px-3 py-1 font-mono text-[0.82rem] font-medium",
                              isBackend
                                ? "border-secondary-accent-border/75 bg-secondary-accent-soft/60 text-secondary-accent-text"
                                : "border-primary-border/75 bg-primary-soft/60 text-accent-text"
                            )}
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>

        {/* Final CTA panel */}
        <Reveal as="section" y={16} className="mt-16 sm:mt-20">
          <div className="cta-panel grain-overlay flex flex-col gap-7 p-7 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-10 md:p-12">
            <div className="relative z-10 max-w-xl">
              <h2 className="heading-cta text-foreground">{a.ctaTitle}</h2>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-muted-foreground">
                {a.ctaBody}
              </p>
            </div>
            <div className="relative z-10 w-full shrink-0 md:w-auto">
              <Magnetic
                strength={0.18}
                maxOffset={6}
                className="w-full md:w-auto"
              >
                <Link
                  href={localePath(raw, "/contact")}
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "w-full md:w-auto"
                  )}
                >
                  <span>{a.ctaButton}</span>
                  <ArrowRight
                    className="size-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </article>
    </div>
  );
}
