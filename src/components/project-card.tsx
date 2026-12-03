import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { BrowserFrame } from "@/components/browser-frame";
import { SpotlightCard } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { WaPlatformCover } from "@/components/wa-platform-cover";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  locale,
  copy,
  headingAs = "h2",
  variant = "default",
  indexLabel,
  priority = false,
}: {
  project: Project;
  locale: Locale;
  copy: Dictionary;
  headingAs?: "h2" | "h3";
  variant?: "default" | "featured";
  indexLabel?: string;
  priority?: boolean;
}) {
  const caseStudyHref = localePath(locale, `/work/${project.slug}`);
  const isMonoTitle = project.slug === "wa-platform";
  const isFeatured = variant === "featured";
  const TitleTag = headingAs;

  const mediaFrame = (
    <Link
      href={caseStudyHref}
      className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
      aria-label={`${project.title[locale]} — ${copy.work.caseStudy}`}
    >
      <BrowserFrame
        label={project.browserLabel}
        live={Boolean(project.liveUrl)}
        className={cn(
          "group-hover/card:border-primary-border",
          isFeatured &&
            "shadow-sm dark:shadow-[0_14px_34px_-12px_rgba(2,8,18,0.72)]"
        )}
      >
        {project.images.cover ? (
          <Image
            src={project.images.cover.src}
            alt={project.images.cover.alt[locale]}
            fill
            priority={priority}
            loading={priority ? undefined : "eager"}
            sizes={
              isFeatured
                ? "(max-width: 1024px) 100vw, 640px"
                : "(max-width: 768px) 100vw, 540px"
            }
            className="origin-top object-cover object-top transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/card:scale-[1.07] group-hover/card:-translate-y-[2.6%] motion-reduce:transition-none motion-reduce:group-hover/card:transform-none"
          />
        ) : (
          <WaPlatformCover
            copy={copy.work.waCover}
            alt={project.images.coverAlt[locale]}
            variant="card"
          />
        )}
      </BrowserFrame>
    </Link>
  );

  if (isFeatured) {
    return (
      <SpotlightCard
        as="article"
        className="group/card relative transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div
          className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/65 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(520px_circle_at_0%_0%,var(--spotlight-glow),transparent_65%)] opacity-80 rtl:bg-[radial-gradient(520px_circle_at_100%_0%,var(--spotlight-glow),transparent_65%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 grid gap-6 p-4 sm:p-6 lg:grid-cols-[1.22fr_0.78fr] lg:items-center lg:gap-8 lg:p-7">
          <div className="rounded-2xl border border-border/80 bg-surface-2/45 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-3">
            {mediaFrame}
          </div>

          <div className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                {indexLabel && (
                  <span
                    dir="ltr"
                    className="inline-flex items-center rounded-full border border-primary-border bg-primary-soft px-2.5 py-0.5 font-mono text-[0.72rem] font-semibold text-accent-text"
                  >
                    {indexLabel}
                  </span>
                )}
                <span className="truncate text-xs font-semibold text-accent-text">
                  {project.clientType[locale]}
                </span>
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag.id}
                  className="inline-flex items-center rounded-full border border-secondary-accent-border/85 bg-secondary-accent-soft/85 px-2.5 py-0.5 text-[0.74rem] font-semibold text-secondary-accent-text"
                >
                  {tag.label[locale]}
                </span>
              ))}
            </div>

            <TitleTag
              className={cn(
                "mt-3.5 text-2xl font-bold leading-snug text-foreground sm:text-[1.72rem]",
                isMonoTitle ? "font-mono tracking-tight" : "font-heading"
              )}
            >
              <Link
                href={caseStudyHref}
                className="transition-colors duration-200 hover:text-accent-text group-hover/card:text-accent-text"
              >
                {isMonoTitle ? (
                  <bdi dir="ltr">{project.title[locale]}</bdi>
                ) : (
                  project.title[locale]
                )}
              </Link>
            </TitleTag>

            <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">
              {project.summary[locale]}
            </p>

            <ul
              aria-label={copy.work.stackTitle}
              className="mt-4 flex flex-wrap items-center gap-1.5"
            >
              {project.techStack.slice(0, 4).map((tech) => (
                <li
                  key={tech}
                  dir="ltr"
                  className="rounded-md border border-border/85 bg-surface-2/75 px-2 py-0.5 font-mono text-[0.72rem] font-medium text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border/80 pt-5">
              <Link
                href={caseStudyHref}
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "btn-primary-surface btn-shine btn-interactive flex-1 sm:flex-none"
                )}
              >
                <span>{copy.work.caseStudy}</span>
                <ArrowRight
                  className="size-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "btn-interactive flex-1 sm:flex-none"
                  )}
                >
                  <span>{copy.work.liveDemo}</span>
                  <ExternalLink
                    className="size-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <Link
                  href={localePath(locale, "/contact")}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "btn-interactive flex-1 sm:flex-none"
                  )}
                >
                  <span>{copy.work.requestWalkthrough}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    );
  }

  return (
    <SpotlightCard
      as="article"
      className="group/card relative flex h-full flex-col transition-[transform,box-shadow,border-color] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div
        className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/55 to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col p-4 sm:p-5">
        {mediaFrame}

        <div className="mt-4 flex flex-1 flex-col">
          <div className="mb-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center rounded-full border border-secondary-accent-border/85 bg-secondary-accent-soft/85 px-2.5 py-0.5 text-[0.73rem] font-semibold text-secondary-accent-text"
                  >
                    {tag.label[locale]}
                  </span>
                ))}
              </div>
              {indexLabel && (
                <span
                  dir="ltr"
                  className="shrink-0 font-mono text-xs font-medium text-muted-foreground/80"
                >
                  {indexLabel}
                </span>
              )}
            </div>

            <TitleTag
              className={cn(
                "mt-3 text-xl font-bold leading-snug text-foreground",
                isMonoTitle ? "font-mono tracking-tight" : "font-heading"
              )}
            >
              <Link
                href={caseStudyHref}
                className="transition-colors duration-200 hover:text-accent-text group-hover/card:text-accent-text"
              >
                {isMonoTitle ? (
                  <bdi dir="ltr">{project.title[locale]}</bdi>
                ) : (
                  project.title[locale]
                )}
              </Link>
            </TitleTag>

            <p className="mt-2 text-[0.93rem] leading-relaxed text-muted-foreground">
              {project.summary[locale]}
            </p>
          </div>

          <p className="mb-4 truncate text-start font-mono text-[0.72rem] font-medium text-muted-foreground/85">
            <bdi dir="ltr">{project.techStack.slice(0, 3).join(" · ")}</bdi>
          </p>

          <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-border/80 pt-4">
            <Link
              href={caseStudyHref}
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "btn-primary-surface btn-shine btn-interactive flex-1 sm:flex-none"
              )}
            >
              <span>{copy.work.caseStudy}</span>
              <ArrowRight
                className="size-3.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "btn-interactive flex-1 sm:flex-none"
                )}
              >
                <span>{copy.work.liveDemo}</span>
                <ExternalLink
                  className="size-3.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <Link
                href={localePath(locale, "/contact")}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "btn-interactive flex-1 sm:flex-none"
                )}
              >
                <span>{copy.work.requestWalkthrough}</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
