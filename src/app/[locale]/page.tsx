import type { Metadata } from "next";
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
import { HomeProcessTimeline } from "@/components/home-process-timeline";
import {
  Magnetic,
  Reveal,
  SpotlightCard,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { buttonVariants } from "@/components/ui/button";
import { isLocale, localeAlternates, localePath, t } from "@/lib/i18n";
import { getFeaturedProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const serviceIcons = [
  LayoutDashboard,
  Globe,
  MessageSquare,
  Bot,
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const copy = t(raw);
  return {
    title: { absolute: copy.meta.title },
    description: copy.meta.description,
    alternates: localeAlternates(raw, "/"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const copy = t(raw);
  const featuredProjects = getFeaturedProjects();
  const services = copy.services.items;

  return (
    <div>
      {/* Hero */}
      <section className="hero-surface relative overflow-hidden">
        <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{copy.home.status}</span>
              </span>
              <span className="meta-tag">{copy.home.eyebrow}</span>
            </div>

            <h1 className="heading-hero text-foreground">
              {copy.home.headlinePrefix}
              <span className="text-accent-text">
                {copy.home.headlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-[660px] text-[clamp(1.02rem,1.35vw,1.14rem)] text-muted-foreground">
              {copy.home.lead}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={localePath(raw, "/contact")}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "w-full sm:w-auto"
                )}
              >
                <span>{copy.home.primary}</span>
                <ArrowRight
                  className="size-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={localePath(raw, "/work")}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full sm:w-auto"
                )}
              >
                {copy.home.secondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div
        className="mx-auto h-px max-w-[1160px] bg-gradient-to-r from-transparent via-border-strong/70 to-transparent"
        aria-hidden="true"
      />

      {/* What I can build for you */}
      <section className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 sm:py-24">
        <Reveal
          as="div"
          y={16}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="section-kicker">
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>{copy.home.servicesKicker}</span>
            </p>
            <h2 className="heading-section mt-2.5 text-foreground">
              {copy.home.servicesTitle}
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
              {copy.home.servicesLead}
            </p>
          </div>
          <Link
            href={localePath(raw, "/services")}
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            <span>{copy.home.servicesAllCta}</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <Stagger
          as="ol"
          stagger={0.075}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12"
        >
          {services.map((item, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            const isWide = index === 0 || index === 3;
            const isSecondaryTone = index === 3;

            return (
              <StaggerItem
                key={item.id}
                as="li"
                y={16}
                className={cn(
                  "min-w-0",
                  isWide ? "lg:col-span-7" : "lg:col-span-5"
                )}
              >
                <SpotlightCard
                  as="div"
                  className="group/service relative h-full transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/service:opacity-100",
                      isSecondaryTone
                        ? "via-secondary-accent/70"
                        : "via-primary/70"
                    )}
                  />
                  {isWide && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(360px_circle_at_100%_0%,var(--spotlight-glow),transparent_68%)] opacity-80 rtl:bg-[radial-gradient(360px_circle_at_0%_0%,var(--spotlight-glow),transparent_68%)]"
                    />
                  )}

                  <Link
                    href={`${localePath(raw, "/services")}#${item.id}`}
                    className="relative z-10 flex h-full flex-col gap-3.5 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-7"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border transition-all duration-300 ease-[var(--ease-spring)] group-hover/service:scale-110 group-hover/service:-rotate-3 group-hover/service:shadow-[0_0_20px_-4px_var(--focus-ring-halo)] motion-reduce:transition-none motion-reduce:group-hover/service:transform-none",
                          isSecondaryTone
                            ? "border-secondary-accent-border bg-secondary-accent-soft text-secondary-accent-text"
                            : "border-primary-border bg-primary-soft text-accent-text"
                        )}
                        aria-hidden="true"
                      >
                        <Icon className="size-[18px] transition-transform duration-300 ease-[var(--ease-spring)] group-hover/service:scale-105 motion-reduce:transition-none motion-reduce:group-hover/service:scale-100" />
                      </span>

                      <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface-2/75 px-2.5 py-1 font-mono text-[0.74rem] font-medium text-muted-foreground transition-colors duration-200 group-hover/service:border-primary-border group-hover/service:text-accent-text">
                        <span dir="ltr">{item.num}</span>
                        <ArrowRight
                          className="size-3.5 text-accent-text transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover/service:translate-x-0.5 rtl:rotate-180 rtl:group-hover/service:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/service:translate-x-0"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading text-[1.12rem] font-bold leading-snug text-foreground transition-colors duration-200 group-hover/service:text-accent-text sm:text-[1.18rem]">
                        {item.title}
                      </h3>
                      <p className="text-[0.93rem] leading-relaxed text-muted-foreground">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-auto border-t border-border/75 pt-4">
                      {isWide ? (
                        <ul className="grid gap-2 sm:grid-cols-2 sm:gap-3">
                          {item.deliverables.slice(0, 2).map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-[0.82rem] leading-snug text-muted-foreground"
                            >
                              <Check
                                className={cn(
                                  "mt-0.5 size-3.5 shrink-0",
                                  isSecondaryTone
                                    ? "text-secondary-accent-text"
                                    : "text-accent-text"
                                )}
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : item.exampleTitle ? (
                        <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-border/80 bg-surface-2/75 px-3 py-1 text-[0.8rem] leading-snug">
                          <span
                            className="size-1.5 shrink-0 rounded-full bg-status-dot"
                            aria-hidden="true"
                          />
                          <span className="truncate font-medium text-foreground/90">
                            {item.exampleTitle}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-start gap-2 text-[0.82rem] leading-snug text-muted-foreground">
                          <Check
                            className="mt-0.5 size-3.5 shrink-0 text-accent-text"
                            aria-hidden="true"
                          />
                          <span>{item.deliverables[1] ?? item.deliverables[0]}</span>
                        </div>
                      )}
                    </div>
                  </Link>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </section>

      <div
        className="mx-auto h-px max-w-[1160px] bg-gradient-to-r from-transparent via-border-strong/70 to-transparent"
        aria-hidden="true"
      />

      {/* Selected work */}
      <section className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 sm:py-24">
        <Reveal
          as="div"
          y={16}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="section-kicker">
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span>{copy.home.workKicker}</span>
            </p>
            <h2 className="heading-section mt-2.5 text-foreground">
              {copy.home.workTitle}
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
              {copy.home.workLead}
            </p>
          </div>
          <Link
            href={localePath(raw, "/work")}
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            <span>{copy.home.workAllCta}</span>
            <ArrowRight
              className="size-4 transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        {featuredProjects.length > 0 && (
          <Reveal y={20} delay={0.04} className="mt-10">
            <ProjectCard
              project={featuredProjects[0]}
              locale={raw}
              copy={copy}
              headingAs="h3"
              variant="featured"
              indexLabel={String(featuredProjects[0].order).padStart(2, "0")}
            />
          </Reveal>
        )}

        {featuredProjects.length > 1 && (
          <Stagger
            stagger={0.09}
            delay={0.04}
            className="mt-6 grid gap-6 md:grid-cols-2"
          >
            {featuredProjects.slice(1).map((project) => (
              <StaggerItem key={project.slug} y={18} className="min-w-0">
                <ProjectCard
                  project={project}
                  locale={raw}
                  copy={copy}
                  headingAs="h3"
                  variant="default"
                  indexLabel={String(project.order).padStart(2, "0")}
                />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </section>

      <div
        className="mx-auto h-px max-w-[1160px] bg-gradient-to-r from-transparent via-border-strong/70 to-transparent"
        aria-hidden="true"
      />

      {/* How we work */}
      <section className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 sm:py-24">
        <Reveal as="div" y={16} className="max-w-2xl">
          <p className="section-kicker">
            <span
              className="size-1.5 rounded-full bg-primary"
              aria-hidden="true"
            />
            <span>{copy.home.processKicker}</span>
          </p>
          <h2 className="heading-section mt-2.5 text-foreground">
            {copy.home.processTitle}
          </h2>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
            {copy.home.processLead}
          </p>
        </Reveal>

        <HomeProcessTimeline steps={copy.home.processSteps} />
      </section>

      {/* Final CTA panel */}
      <section className="mx-auto max-w-[1160px] px-4 pb-16 sm:px-6 sm:pb-24">
        <Reveal as="div" y={18}>
          <div className="cta-panel aurora-surface overflow-hidden">
            <div className="aurora-layer" aria-hidden="true">
              <div className="aurora-orb aurora-orb-primary" />
              <div className="aurora-orb aurora-orb-secondary" />
            </div>
            <div className="grain-layer" aria-hidden="true" />
            <div className="relative z-10 flex flex-col gap-7 p-7 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-10 md:p-12">
              <div className="max-w-xl">
                <span className="status-pill mb-4">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{copy.home.status}</span>
                </span>
                <h2 className="heading-cta text-foreground">
                  {copy.home.contactBandTitle}
                </h2>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-muted-foreground">
                  {copy.home.contactBandBody}
                </p>
              </div>
              <Magnetic
                strength={0.22}
                maxOffset={7}
                tilt={4}
                className="w-full shrink-0 md:w-auto"
              >
                <Link
                  href={localePath(raw, "/contact")}
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "btn-primary-surface btn-shine btn-interactive w-full md:w-auto"
                  )}
                >
                  <span>{copy.home.contactBandCta}</span>
                  <ArrowRight
                    className="size-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
