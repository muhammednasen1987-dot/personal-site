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
      <section className="aurora-surface relative overflow-hidden border-b border-border/75">
        <div className="aurora-layer" aria-hidden="true">
          <div className="aurora-orb aurora-orb-primary" />
          <div className="aurora-orb aurora-orb-secondary" />
        </div>
        <div className="grain-layer" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <header className="max-w-3xl">
            <div
              className="motion-enter flex flex-wrap items-center gap-3"
              style={{ "--enter-delay": "0ms", "--enter-y": "10px" } as CSSProperties}
            >
              <p className="section-kicker">
                <span
                  className="size-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>{copy.work.kicker}</span>
              </p>
              <span
                dir="ltr"
                className="inline-flex items-center rounded-full border border-border bg-card/85 px-2.5 py-0.5 font-mono text-[0.72rem] font-medium text-muted-foreground shadow-xs"
              >
                {indexRange}
              </span>
            </div>

            <h1
              className="motion-enter heading-page mt-3 text-foreground"
              style={{ "--enter-delay": "50ms", "--enter-y": "14px" } as CSSProperties}
            >
              {copy.work.title}
            </h1>

            <p
              className="motion-enter mt-4 max-w-2xl text-[clamp(1rem,1.35vw,1.12rem)] leading-relaxed text-muted-foreground"
              style={{ "--enter-delay": "100ms", "--enter-y": "14px" } as CSSProperties}
            >
              {copy.work.lead}
            </p>
          </header>
        </div>
      </section>

      {/* Filterable portfolio showcase + closing CTA */}
      <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14">
        <WorkGrid
          projects={allProjects}
          tags={tags}
          locale={raw}
          copy={copy}
        />

        <Reveal as="section" y={18} className="mt-16 sm:mt-20">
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
                  {copy.work.contactCtaTitle}
                </h2>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-muted-foreground">
                  {copy.work.contactCtaBody}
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
