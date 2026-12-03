import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bot,
  Globe,
  LayoutDashboard,
  MessageSquare,
} from "lucide-react";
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

      <div className="section-divider" aria-hidden="true" />

      {/* What I can build for you */}
      <section className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker">{copy.home.servicesKicker}</p>
            <h2 className="heading-section mt-2 text-foreground">
              {copy.home.servicesTitle}
            </h2>
            <p className="mt-3 text-[0.98rem] text-muted-foreground">
              {copy.home.servicesLead}
            </p>
          </div>
          <Link
            href={localePath(raw, "/services")}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            <span>{copy.home.servicesAllCta}</span>
            <ArrowRight
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ol className="mt-9 grid gap-5 sm:grid-cols-2">
          {services.map((item, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return (
              <li key={item.id}>
                <Link
                  href={`${localePath(raw, "/services")}#${item.id}`}
                  className="surface-card surface-card-interactive group flex h-full flex-col gap-3 p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="service-icon" aria-hidden="true">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-muted-foreground">
                      <span>{item.num}</span>
                      <ArrowRight
                        className="size-3.5 text-accent-text opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <h3 className="font-heading text-[1.08rem] font-semibold leading-snug text-foreground transition-colors group-hover:text-accent-text">
                    {item.title}
                  </h3>
                  <p className="text-[0.92rem] leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* Selected work */}
      <section className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker">{copy.home.workKicker}</p>
            <h2 className="heading-section mt-2 text-foreground">
              {copy.home.workTitle}
            </h2>
            <p className="mt-3 text-[0.98rem] text-muted-foreground">
              {copy.home.workLead}
            </p>
          </div>
          <Link
            href={localePath(raw, "/work")}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            <span>{copy.home.workAllCta}</span>
            <ArrowRight
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={raw}
              copy={copy}
              headingAs="h3"
            />
          ))}
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* How we work */}
      <section className="mx-auto max-w-[1160px] px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="section-kicker">{copy.home.processKicker}</p>
          <h2 className="heading-section mt-2 text-foreground">
            {copy.home.processTitle}
          </h2>
          <p className="mt-3 text-[0.98rem] text-muted-foreground">
            {copy.home.processLead}
          </p>
        </div>

        <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {copy.home.processSteps.map((step) => (
            <li
              key={step.num}
              className="surface-card flex flex-col gap-3 p-6"
            >
              <span className="step-badge self-start">{step.num}</span>
              <h3 className="font-heading text-[1.06rem] font-semibold leading-snug text-foreground">
                {step.title}
              </h3>
              <p className="text-[0.91rem] leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Final CTA panel */}
      <section className="mx-auto max-w-[1160px] px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="cta-panel flex flex-col gap-6 p-7 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-8 md:p-11">
          <div className="max-w-xl">
            <h2 className="heading-cta text-foreground">
              {copy.home.contactBandTitle}
            </h2>
            <p className="mt-2.5 text-[0.97rem] text-muted-foreground">
              {copy.home.contactBandBody}
            </p>
          </div>
          <Link
            href={localePath(raw, "/contact")}
            className={cn(
              buttonVariants({ variant: "default" }),
              "w-full shrink-0 md:w-auto"
            )}
          >
            <span>{copy.home.contactBandCta}</span>
            <ArrowRight
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}
