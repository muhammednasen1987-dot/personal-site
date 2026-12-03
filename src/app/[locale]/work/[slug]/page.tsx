import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Monitor,
  Smartphone,
} from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/browser-frame";
import { buttonVariants } from "@/components/ui/button";
import { WaPlatformCover } from "@/components/wa-platform-cover";
import {
  isLocale,
  localeAlternates,
  localePath,
  locales,
  t,
} from "@/lib/i18n";
import {
  getNextProject,
  getProjectBySlug,
  getProjects,
} from "@/lib/projects";
import { displayName } from "@/lib/site";
import { cn } from "@/lib/utils";

type PageParams = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  const allProjects = getProjects();
  return locales.flatMap((locale) =>
    allProjects.map((project) => ({
      locale,
      slug: project.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const copy = t(locale);
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: copy.notFound.title,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const projectTitle = project.title[locale];
  const fullTitle = `${projectTitle} · ${displayName(locale)}`;
  const description = project.summary[locale];

  return {
    title: projectTitle,
    description,
    alternates: localeAlternates(locale, `/work/${project.slug}`),
    openGraph: {
      title: fullTitle,
      description,
      type: "article",
      images: [
        {
          url: project.images.ogImage,
          alt: project.images.coverAlt[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [project.images.ogImage],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageParams) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const copy = t(raw);
  const nextProject = getNextProject(project.slug);
  const isMonoTitle = project.slug === "wa-platform";
  const desktopShots = project.images.gallery.filter(
    (img) => img.device === "desktop"
  );
  const mobileShots = project.images.gallery.filter(
    (img) => img.device === "mobile"
  );

  return (
    <article className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href={localePath(raw, "/work")}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text underline-offset-4 hover:underline"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
        <span>{copy.work.backToWork}</span>
      </Link>

      {/* Case study hero */}
      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="section-kicker">{project.clientType[raw]}</span>
          {project.year && (
            <span className="meta-tag" dir="ltr">
              {project.year}
            </span>
          )}
        </div>

        <h1
          className={cn(
            "heading-page mt-3 text-foreground",
            isMonoTitle && "font-mono tracking-tight"
          )}
        >
          {isMonoTitle ? (
            <bdi dir="ltr">{project.title[raw]}</bdi>
          ) : (
            project.title[raw]
          )}
        </h1>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {project.summary[raw]}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span key={tag.id} className="meta-tag">
              {tag.label[raw]}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {project.liveUrl ? (
            <>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "w-full sm:w-auto"
                )}
              >
                <span>{project.liveLabel[raw]}</span>
                <ExternalLink
                  className="size-4 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
              <Link
                href={localePath(raw, "/contact")}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full sm:w-auto"
                )}
              >
                <span>{copy.work.contactCtaButton}</span>
                <ArrowRight
                  className="size-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            </>
          ) : (
            <Link
              href={localePath(raw, "/contact")}
              className={cn(
                buttonVariants({ variant: "default" }),
                "w-full sm:w-auto"
              )}
            >
              <span>{project.liveLabel[raw]}</span>
              <ArrowRight
                className="size-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>

        {project.demoNote && (
          <p className="mt-6 max-w-3xl rounded-e-[10px] border-s-2 border-primary bg-surface-2/75 py-3 ps-4 pe-4 text-[0.94rem] font-medium leading-relaxed text-foreground">
            {project.demoNote[raw]}
          </p>
        )}
      </header>

      {/* Cover showcase */}
      <section className="mt-10" aria-label={project.images.coverAlt[raw]}>
        <BrowserFrame
          label={project.browserLabel}
          viewportClassName={
            project.images.cover
              ? "aspect-[16/10]"
              : "aspect-auto min-h-[280px] sm:aspect-[16/9]"
          }
        >
          {project.images.cover ? (
            <Image
              src={project.images.cover.src}
              alt={project.images.cover.alt[raw]}
              fill
              priority
              sizes="(max-width: 1160px) 100vw, 1112px"
              className="object-cover object-top"
            />
          ) : (
            <WaPlatformCover
              copy={copy.work.waCover}
              alt={project.images.coverAlt[raw]}
              variant="hero"
            />
          )}
        </BrowserFrame>
      </section>

      {/* Problem & Solution */}
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="surface-card p-6 sm:p-8">
          <p className="section-kicker">01</p>
          <h2 className="mt-2 font-heading text-xl font-bold text-foreground">
            {copy.work.problemTitle}
          </h2>
          <p className="mt-3 text-[0.96rem] leading-relaxed text-muted-foreground">
            {project.problem[raw]}
          </p>
        </div>

        <div className="surface-card p-6 sm:p-8">
          <p className="section-kicker">02</p>
          <h2 className="mt-2 font-heading text-xl font-bold text-foreground">
            {copy.work.solutionTitle}
          </h2>
          <p className="mt-3 text-[0.96rem] leading-relaxed text-muted-foreground">
            {project.solution[raw]}
          </p>
        </div>
      </section>

      {/* Key features */}
      <section className="mt-14">
        <h2 className="heading-section text-foreground">
          {copy.work.featuresTitle}
        </h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-2">
          {project.features.map((feature, index) => (
            <li
              key={feature.title.en}
              className="surface-card flex flex-col items-start gap-3 p-6"
            >
              <span className="step-badge">0{index + 1}</span>
              <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
                {feature.title[raw]}
              </h3>
              <p className="text-[0.93rem] leading-relaxed text-muted-foreground">
                {feature.body[raw]}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Optional honest scope limits (e.g. wa-platform) */}
      {project.scopeLimits && (
        <section className="mt-12 rounded-xl border border-border bg-surface-2/60 p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-foreground">
            {project.scopeLimits.title[raw]}
          </h2>
          <ul className="mt-4 grid gap-3 text-[0.94rem] text-muted-foreground sm:grid-cols-2">
            {project.scopeLimits.items[raw].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="mt-2 size-2 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Tech stack */}
      <section className="mt-14">
        <h2 className="heading-section text-foreground">
          {copy.work.stackTitle}
        </h2>
        <ul className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.techStack.map((tech) => (
            <li
              key={tech}
              dir="ltr"
              className="inline-flex items-center rounded-lg border border-primary-border bg-primary-soft px-3.5 py-1.5 font-mono text-sm font-medium text-accent-text"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      {/* Gallery (Desktop + Mobile screenshots) */}
      {project.images.gallery.length > 0 && (
        <section className="mt-14">
          <h2 className="heading-section text-foreground">
            {copy.work.galleryTitle}
          </h2>

          {desktopShots.length === 1 && mobileShots.length === 1 ? (
            <div className="mt-7 grid gap-8 lg:grid-cols-[1.45fr_0.55fr] lg:items-center">
              <figure className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <Monitor className="size-3.5 text-accent-text" aria-hidden="true" />
                  <span>{copy.work.desktopView}</span>
                </div>
                <BrowserFrame label={project.browserLabel}>
                  <Image
                    src={desktopShots[0].src}
                    alt={desktopShots[0].alt[raw]}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover object-top"
                  />
                </BrowserFrame>
                {desktopShots[0].caption && (
                  <figcaption className="text-sm text-muted-foreground">
                    {desktopShots[0].caption[raw]}
                  </figcaption>
                )}
              </figure>

              <figure className="surface-card flex flex-col items-center gap-4 p-6 text-center">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <Smartphone
                    className="size-3.5 text-accent-text"
                    aria-hidden="true"
                  />
                  <span>{copy.work.mobileView}</span>
                </div>
                <PhoneFrame className="max-w-[240px]">
                  <Image
                    src={mobileShots[0].src}
                    alt={mobileShots[0].alt[raw]}
                    width={mobileShots[0].width}
                    height={mobileShots[0].height}
                    loading="eager"
                    sizes="240px"
                    className="h-auto w-full"
                  />
                </PhoneFrame>
                {mobileShots[0].caption && (
                  <figcaption className="max-w-xs text-sm text-muted-foreground">
                    {mobileShots[0].caption[raw]}
                  </figcaption>
                )}
              </figure>
            </div>
          ) : (
            <div className="mt-7 space-y-8">
              {desktopShots.length > 0 && (
                <div
                  className={cn(
                    "grid gap-x-6 gap-y-8",
                    desktopShots.length > 1 ? "lg:grid-cols-2" : "grid-cols-1"
                  )}
                >
                  {desktopShots.map((shot) => (
                    <figure key={shot.src} className="space-y-3">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                        <Monitor className="size-3.5 text-accent-text" aria-hidden="true" />
                        <span>{copy.work.desktopView}</span>
                      </div>
                      <BrowserFrame label={project.browserLabel}>
                        <Image
                          src={shot.src}
                          alt={shot.alt[raw]}
                          fill
                          loading="eager"
                          sizes={
                            desktopShots.length > 1
                              ? "(max-width: 1024px) 100vw, 540px"
                              : "(max-width: 1160px) 100vw, 1112px"
                          }
                          className="object-cover object-top"
                        />
                      </BrowserFrame>
                      {shot.caption && (
                        <figcaption className="text-sm leading-relaxed text-muted-foreground">
                          {shot.caption[raw]}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}

              {mobileShots.length > 0 && (
                <div className="surface-card p-6 sm:p-8">
                  {mobileShots.length === 1 ? (
                    <figure className="flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-center md:gap-10 md:text-start">
                      <PhoneFrame className="mx-0 shrink-0 max-w-[250px] sm:max-w-[260px]">
                        <Image
                          src={mobileShots[0].src}
                          alt={mobileShots[0].alt[raw]}
                          width={mobileShots[0].width}
                          height={mobileShots[0].height}
                          loading="eager"
                          sizes="260px"
                          className="h-auto w-full"
                        />
                      </PhoneFrame>
                      <div className="flex max-w-md flex-col items-center gap-3 md:items-start">
                        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                          <Smartphone
                            className="size-3.5 text-accent-text"
                            aria-hidden="true"
                          />
                          <span>{copy.work.mobileView}</span>
                        </div>
                        {mobileShots[0].caption && (
                          <figcaption className="text-[0.95rem] leading-relaxed text-muted-foreground">
                            {mobileShots[0].caption[raw]}
                          </figcaption>
                        )}
                      </div>
                    </figure>
                  ) : (
                    <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-center md:gap-12">
                      {mobileShots.map((shot) => (
                        <figure
                          key={shot.src}
                          className="flex flex-col items-center gap-4 text-center"
                        >
                          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                            <Smartphone
                              className="size-3.5 text-accent-text"
                              aria-hidden="true"
                            />
                            <span>{copy.work.mobileView}</span>
                          </div>
                          <PhoneFrame>
                            <Image
                              src={shot.src}
                              alt={shot.alt[raw]}
                              width={shot.width}
                              height={shot.height}
                              loading="eager"
                              sizes="280px"
                              className="h-auto w-full"
                            />
                          </PhoneFrame>
                          {shot.caption && (
                            <figcaption className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                              {shot.caption[raw]}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Next project + Contact CTA */}
      <section className="mt-16 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Link
          href={localePath(raw, `/work/${nextProject.slug}`)}
          className="surface-card surface-card-interactive group flex flex-col justify-between gap-4 p-6 sm:p-8"
        >
          <div>
            <p className="section-kicker">{copy.work.nextProjectLabel}</p>
            <h2
              className={cn(
                "mt-2 text-2xl font-bold text-foreground transition-colors group-hover:text-accent-text",
                nextProject.slug === "wa-platform"
                  ? "font-mono tracking-tight"
                  : "font-heading"
              )}
            >
              {nextProject.slug === "wa-platform" ? (
                <bdi dir="ltr">{nextProject.title[raw]}</bdi>
              ) : (
                nextProject.title[raw]
              )}
            </h2>
            <p className="mt-2 text-[0.94rem] leading-relaxed text-muted-foreground">
              {nextProject.summary[raw]}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text">
            <span>{copy.work.caseStudy}</span>
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Link>

        <div className="cta-panel flex flex-col justify-between gap-5 p-6 sm:p-8">
          <div>
            <h2 className="heading-cta text-foreground">
              {copy.work.contactCtaTitle}
            </h2>
            <p className="mt-2.5 text-[0.95rem] text-muted-foreground">
              {copy.work.contactCtaBody}
            </p>
          </div>
          <div>
            <Link
              href={localePath(raw, "/contact")}
              className={cn(
                buttonVariants({ variant: "default" }),
                "w-full sm:w-auto"
              )}
            >
              <span>{copy.work.contactCtaButton}</span>
              <ArrowRight
                className="size-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
