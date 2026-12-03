import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { BrowserFrame } from "@/components/browser-frame";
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
}: {
  project: Project;
  locale: Locale;
  copy: Dictionary;
  headingAs?: "h2" | "h3";
}) {
  const caseStudyHref = localePath(locale, `/work/${project.slug}`);
  const isMonoTitle = project.slug === "wa-platform";
  const TitleTag = headingAs;

  return (
    <article className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden p-4 sm:p-5">
      <Link
        href={caseStudyHref}
        className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        aria-label={`${project.title[locale]} — ${copy.work.caseStudy}`}
      >
        <BrowserFrame
          label={project.browserLabel}
          className="transition-colors group-hover:border-border-strong"
        >
          {project.images.cover ? (
            <Image
              src={project.images.cover.src}
              alt={project.images.cover.alt[locale]}
              fill
              loading="eager"
              sizes="(max-width: 768px) 100vw, (max-width: 1160px) 50vw, 360px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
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

      <div className="mt-4 flex flex-1 flex-col">
        <div className="mb-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag.id} className="meta-tag text-[0.74rem]">
                {tag.label[locale]}
              </span>
            ))}
          </div>

          <TitleTag
            className={cn(
              "mt-3 text-xl font-bold leading-snug text-foreground",
              isMonoTitle ? "font-mono tracking-tight" : "font-heading"
            )}
          >
            <Link
              href={caseStudyHref}
              className="transition-colors hover:text-accent-text"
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

        <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
          <Link
            href={caseStudyHref}
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "flex-1 sm:flex-none"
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
                "flex-1 sm:flex-none"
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
                "flex-1 sm:flex-none"
              )}
            >
              <span>{copy.work.requestWalkthrough}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
