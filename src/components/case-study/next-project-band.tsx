"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { WaPlatformCover } from "@/components/wa-platform-cover";
import { Magnetic, Reveal, SpotlightCard } from "@/components/motion";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type NextProjectPreview = {
  slug: string;
  href: string;
  title: string;
  summary: string;
  browserLabel: string;
  tags: readonly string[];
  cover: {
    src: string;
    alt: string;
  } | null;
  coverAlt: string;
};

export function NextProjectBand({
  nextProject,
  contactHref,
  waCoverCopy,
  labels,
}: {
  nextProject: NextProjectPreview;
  contactHref: string;
  waCoverCopy: Dictionary["work"]["waCover"];
  labels: {
    nextProjectLabel: string;
    caseStudy: string;
    contactCtaTitle: string;
    contactCtaBody: string;
    contactCtaButton: string;
  };
}) {
  const isMonoTitle = nextProject.slug === "wa-platform";

  return (
    <section className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-[1.18fr_0.82fr] lg:items-stretch">
      {/* Next Project card with large hover image reveal */}
      <Reveal y={20} className="flex">
        <SpotlightCard
          as="div"
          className="group relative flex w-full flex-col transition-[transform,border-color,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-primary-border motion-reduce:hover:translate-y-0"
        >
          <Link
            href={nextProject.href}
            className="relative z-10 flex h-full flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          >
            {/* Large visual preview reveal stage */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border/80 bg-surface-2/60 sm:aspect-[2/1]">
              {nextProject.cover ? (
                <>
                  <Image
                    src={nextProject.cover.src}
                    alt={nextProject.cover.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 660px"
                    className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  {/* Subtle atmospheric veil that clears cleanly on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card/70 via-card/15 to-transparent transition-opacity duration-500 group-hover:opacity-25"
                  />
                  <div
                    aria-hidden="true"
                    dir="ltr"
                    className="pointer-events-none absolute start-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-md border border-border-strong/80 bg-card/88 px-2.5 py-1 font-mono text-[0.68rem] font-medium text-muted-foreground shadow-xs backdrop-blur-md transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-0.5 group-hover:border-primary-border group-hover:text-accent-text motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                  >
                    <span className="size-1.5 rounded-full bg-primary" />
                    <span>{nextProject.browserLabel}</span>
                  </div>
                </>
              ) : (
                <WaPlatformCover
                  copy={waCoverCopy}
                  alt={nextProject.coverAlt}
                  variant="card"
                  className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              )}
            </div>

            {/* Next project editorial details */}
            <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="section-kicker">{labels.nextProjectLabel}</p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {nextProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-surface-2/80 px-2 py-0.5 text-[0.72rem] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h2
                  className={cn(
                    "mt-3 text-2xl font-bold text-foreground transition-colors group-hover:text-accent-text sm:text-[1.65rem]",
                    isMonoTitle
                      ? "font-mono tracking-tight"
                      : "font-heading tracking-[var(--heading-tracking)]"
                  )}
                >
                  {isMonoTitle ? (
                    <bdi dir="ltr">{nextProject.title}</bdi>
                  ) : (
                    nextProject.title
                  )}
                </h2>

                <p className="mt-2.5 text-[0.94rem] leading-relaxed text-muted-foreground">
                  {nextProject.summary}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border/75 pt-4">
                <span className="text-sm font-semibold text-accent-text">
                  {labels.caseStudy}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-8 items-center justify-center rounded-full border border-primary-border bg-primary-soft text-accent-text transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5 motion-reduce:group-hover:translate-x-0" />
                </span>
              </div>
            </div>
          </Link>
        </SpotlightCard>
      </Reveal>

      {/* Contact CTA panel */}
      <Reveal y={20} delay={0.1} className="flex">
        <div className="cta-panel relative flex w-full flex-col justify-center gap-7 p-6 sm:p-8 lg:p-10">
          <div className="aurora-layer" aria-hidden="true">
            <div className="aurora-orb aurora-orb-secondary opacity-70" />
            <div className="aurora-orb aurora-orb-tertiary opacity-50" />
          </div>
          <div className="grain-layer" aria-hidden="true" />

          <div className="relative z-10 space-y-3.5">
            <span
              aria-hidden="true"
              className="inline-block h-1 w-12 rounded-full bg-gradient-to-r from-primary to-secondary-accent rtl:bg-gradient-to-l"
            />
            <h2 className="heading-cta text-foreground">
              {labels.contactCtaTitle}
            </h2>
            <p className="text-[0.95rem] leading-relaxed text-muted-foreground">
              {labels.contactCtaBody}
            </p>
          </div>

          <div className="relative z-10 border-t border-border/70 pt-6">
            <Magnetic strength={0.18} maxOffset={5} className="w-full sm:w-auto">
              <Link
                href={contactHref}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "btn-primary-surface btn-shine btn-interactive w-full sm:w-auto"
                )}
              >
                <span>{labels.contactCtaButton}</span>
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
  );
}
