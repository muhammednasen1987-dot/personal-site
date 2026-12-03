import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Magnetic, Reveal } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { WorkGrid } from "@/components/work-grid";
import { isLocale, localeAlternates, localePath, t } from "@/lib/i18n";
import { getAllProjectTags, getProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = t(locale);
  return {
    title: copy.work.title,
    description: copy.work.metaDescription,
    alternates: localeAlternates(locale, "/work"),
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  const copy = t(raw);
  const allProjects = getProjects();
  const tags = getAllProjectTags();
  const indexRange = `01 — ${String(allProjects.length).padStart(2, "0")}`;

  return (
    <div>
      {/* Editorial header band */}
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
              style={{ "--enter-delay": "0ms", "--enter-y": "10px" } as CSSProperties}
            >
              <span className="meta-tag">{copy.work.kicker}</span>
              <span
                dir="ltr"
                className="inline-flex items-center rounded-lg border border-border bg-card/85 px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground backdrop-blur-xs"
              >
                {indexRange}
              </span>
            </div>

            <h1
              className="motion-enter heading-page text-foreground"
              style={{ "--enter-delay": "70ms", "--enter-y": "14px" } as CSSProperties}
            >
              {copy.work.title}
            </h1>

            <p
              className="motion-enter mt-4 max-w-2xl text-[clamp(1rem,1.35vw,1.14rem)] leading-relaxed text-pretty text-muted-foreground"
              style={{ "--enter-delay": "140ms", "--enter-y": "14px" } as CSSProperties}
            >
              {copy.work.lead}
            </p>
          </header>
        </div>
      </section>

      {/* Filterable portfolio showcase + closing CTA */}
      <div className="mx-auto max-w-[1160px] px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20">
        <WorkGrid
          projects={allProjects}
          tags={tags}
          locale={raw}
          copy={copy}
        />

        <Reveal as="section" y={16} className="mt-16 sm:mt-20">
          <div className="cta-panel grain-overlay overflow-hidden">
            <div className="relative z-10 flex flex-col gap-7 p-7 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-10 md:p-12">
              <div className="max-w-xl">
                <span className="status-pill mb-4">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{copy.home.status}</span>
                </span>
                <h2 className="heading-cta text-foreground">
                  {copy.work.contactCtaTitle}
                </h2>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-muted-foreground">
                  {copy.work.contactCtaBody}
                </p>
              </div>
              <Magnetic
                strength={0.18}
                maxOffset={6}
                className="w-full shrink-0 md:w-auto"
              >
                <Link
                  href={localePath(raw, "/contact")}
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "w-full md:w-auto"
                  )}
                >
                  <span>{copy.work.contactCtaButton}</span>
                  <ArrowRight
                    className="size-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
