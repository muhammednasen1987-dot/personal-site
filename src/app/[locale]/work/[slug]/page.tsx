import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Info,
  Minus,
  ShieldAlert,
} from "lucide-react";
import { FeaturesBento } from "@/components/case-study/features-bento";
import { HeroShowcase } from "@/components/case-study/hero-showcase";
import {
  CaseStudyLightboxProvider,
  type LightboxSlide,
} from "@/components/case-study/lightbox-context";
import { NarrativeSplit } from "@/components/case-study/narrative-split";
import { NextProjectBand } from "@/components/case-study/next-project-band";
import {
  ProjectGallery,
  type GalleryShot,
} from "@/components/case-study/project-gallery";
import {
  StickyToc,
  type TocSectionItem,
} from "@/components/case-study/sticky-toc";
import { TechStackBand } from "@/components/case-study/tech-stack-band";
import { Magnetic, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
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

function enterStyle(delayMs: number, yPx = 14): CSSProperties {
  return {
    "--enter-delay": `${delayMs}ms`,
    "--enter-y": `${yPx}px`,
  } as CSSProperties;
}

function SectionHeading({
  num,
  title,
  count,
}: {
  num: string;
  title: string;
  count?: number;
}) {
  return (
    <Reveal y={12} amount={0.05}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span
              dir="ltr"
              className="font-mono text-xs font-semibold tracking-wider text-accent-text"
            >
              {num}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-primary/70 to-transparent rtl:bg-gradient-to-l"
            />
          </div>
          <h2 className="heading-section text-foreground">{title}</h2>
        </div>

        {typeof count === "number" && (
          <div className="flex flex-1 items-center justify-end gap-4 pb-1">
            <span
              aria-hidden="true"
              className="hidden h-px flex-1 bg-gradient-to-r from-transparent via-border/75 to-border sm:block rtl:bg-gradient-to-l"
            />
            <span
              dir="ltr"
              className="shrink-0 rounded-md border border-border bg-surface-2/80 px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground"
            >
              {String(count).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default async function ProjectCaseStudyPage({ params }: PageParams) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const copy = t(raw);
  const allProjects = getProjects();
  const projectIndex =
    allProjects.findIndex((item) => item.slug === project.slug) + 1;
  const nextProject = getNextProject(project.slug);
  const isMonoTitle = project.slug === "wa-platform";

  // Build unified lightbox slide list (gallery + cover if not already in gallery)
  const lightboxSlides: LightboxSlide[] = [];
  const slideIndexBySrc = new Map<string, number>();

  if (
    project.images.cover &&
    !project.images.gallery.some((img) => img.src === project.images.cover?.src)
  ) {
    slideIndexBySrc.set(project.images.cover.src, lightboxSlides.length);
    lightboxSlides.push({
      src: project.images.cover.src,
      width: project.images.cover.width,
      height: project.images.cover.height,
      device: project.images.cover.device,
      alt: project.images.cover.alt[raw],
      caption: project.images.cover.caption?.[raw],
    });
  }

  for (const shot of project.images.gallery) {
    if (!slideIndexBySrc.has(shot.src)) {
      slideIndexBySrc.set(shot.src, lightboxSlides.length);
      lightboxSlides.push({
        src: shot.src,
        width: shot.width,
        height: shot.height,
        device: shot.device,
        alt: shot.alt[raw],
        caption: shot.caption?.[raw],
      });
    }
  }

  const desktopShots: GalleryShot[] = project.images.gallery
    .filter((img) => img.device === "desktop")
    .map((img) => ({
      src: img.src,
      width: img.width,
      height: img.height,
      device: img.device,
      alt: img.alt[raw],
      caption: img.caption?.[raw],
      slideIndex: slideIndexBySrc.get(img.src) ?? 0,
    }));

  const mobileShots: GalleryShot[] = project.images.gallery
    .filter((img) => img.device === "mobile")
    .map((img) => ({
      src: img.src,
      width: img.width,
      height: img.height,
      device: img.device,
      alt: img.alt[raw],
      caption: img.caption?.[raw],
      slideIndex: slideIndexBySrc.get(img.src) ?? 0,
    }));

  // Dynamic section numbering + sticky TOC items matching visible sections
  let sectionNum = 0;
  const nextNum = () => String(++sectionNum).padStart(2, "0");

  const narrativeNum = nextNum();
  const featuresNum = nextNum();
  const scopeNum = project.scopeLimits ? nextNum() : null;
  const stackNum = nextNum();
  const galleryNum = project.images.gallery.length > 0 ? nextNum() : null;

  const tocItems: TocSectionItem[] = [
    { id: "narrative", num: narrativeNum, label: copy.caseStudy.overview },
    { id: "features", num: featuresNum, label: copy.work.featuresTitle },
    ...(scopeNum
      ? [{ id: "scope", num: scopeNum, label: copy.caseStudy.scope }]
      : []),
    { id: "stack", num: stackNum, label: copy.work.stackTitle },
    ...(galleryNum
      ? [{ id: "gallery", num: galleryNum, label: copy.work.galleryTitle }]
      : []),
  ];

  const localizedFeatures = project.features.map((feature) => ({
    key: feature.title.en,
    title: feature.title[raw],
    body: feature.body[raw],
  }));

  return (
    <CaseStudyLightboxProvider
      slides={lightboxSlides}
      labels={{
        lightboxLabel: copy.caseStudy.lightboxLabel,
        previousImage: copy.caseStudy.previousImage,
        nextImage: copy.caseStudy.nextImage,
        closeLabel: copy.nav.close,
        desktopView: copy.work.desktopView,
        mobileView: copy.work.mobileView,
      }}
    >
      <article>
        {/* Cinematic Atmospheric Hero + Perspective Cover Showcase */}
        <section className="aurora-surface relative overflow-x-clip border-b border-border/75">
          <div className="aurora-layer" aria-hidden="true">
            <div className="aurora-orb aurora-orb-primary" />
            <div className="aurora-orb aurora-orb-secondary" />
          </div>
          <div className="grain-layer" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background to-transparent"
          />

          <div className="relative z-10 mx-auto max-w-[1160px] px-4 pt-8 pb-14 sm:px-6 sm:pt-11 sm:pb-20">
            {/* Top navigation bar + mono case index */}
            <div
              className="motion-enter flex flex-wrap items-center justify-between gap-3"
              style={enterStyle(0, 10)}
            >
              <Link
                href={localePath(raw, "/work")}
                className="btn-interactive inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-2xs backdrop-blur-xs transition-colors hover:border-primary-border hover:bg-surface-2 hover:text-accent-text"
              >
                <ArrowLeft
                  className="size-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
                <span>{copy.work.backToWork}</span>
              </Link>

              <div
                dir="ltr"
                className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/75 px-3 py-1 font-mono text-[0.74rem] font-medium text-muted-foreground backdrop-blur-xs"
              >
                <span className="text-accent-text">
                  {String(projectIndex).padStart(2, "0")}
                </span>
                <span className="opacity-45">/</span>
                <span>{String(allProjects.length).padStart(2, "0")}</span>
                <span className="hidden opacity-40 sm:inline">·</span>
                <span className="hidden sm:inline">{project.browserLabel}</span>
              </div>
            </div>

            {/* Hero Editorial Header */}
            <header className="mt-7 max-w-4xl sm:mt-9">
              <div
                className="motion-enter flex flex-wrap items-center gap-2.5"
                style={enterStyle(50, 12)}
              >
                <span className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{project.clientType[raw]}</span>
                </span>
                {project.year && (
                  <span className="meta-tag" dir="ltr">
                    {project.year}
                  </span>
                )}
              </div>

              <h1
                className={cn(
                  "motion-enter mt-4 font-heading text-[clamp(2.15rem,4.8vw,3.45rem)] font-bold leading-[1.15] tracking-[var(--heading-tracking)] text-foreground rtl:leading-[1.3]",
                  isMonoTitle && "font-mono tracking-tight"
                )}
                style={enterStyle(90, 16)}
              >
                {isMonoTitle ? (
                  <bdi dir="ltr" className="text-gradient">
                    {project.title[raw]}
                  </bdi>
                ) : (
                  project.title[raw]
                )}
              </h1>

              <p
                className="motion-enter mt-4 max-w-3xl text-[clamp(1.03rem,1.45vw,1.18rem)] leading-relaxed text-muted-foreground"
                style={enterStyle(130, 14)}
              >
                {project.summary[raw]}
              </p>

              {/* Tags + Primary/Secondary CTA row */}
              <div
                className="motion-enter mt-6 flex flex-wrap items-center gap-2"
                style={enterStyle(160, 12)}
              >
                {project.tags.map((tag) => (
                  <span key={tag.id} className="meta-tag">
                    {tag.label[raw]}
                  </span>
                ))}
              </div>

              <div
                className="motion-enter mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
                style={enterStyle(190, 12)}
              >
                {project.liveUrl ? (
                  <>
                    <Magnetic
                      strength={0.18}
                      maxOffset={5}
                      className="w-full sm:w-auto"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "default" }),
                          "btn-primary-surface btn-shine btn-interactive w-full sm:w-auto"
                        )}
                      >
                        <span>{project.liveLabel[raw]}</span>
                        <ExternalLink
                          className="size-4 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </a>
                    </Magnetic>
                    <Link
                      href={localePath(raw, "/contact")}
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "btn-interactive w-full sm:w-auto"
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
                  <Magnetic
                    strength={0.18}
                    maxOffset={5}
                    className="w-full sm:w-auto"
                  >
                    <Link
                      href={localePath(raw, "/contact")}
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "btn-primary-surface btn-shine btn-interactive w-full sm:w-auto"
                      )}
                    >
                      <span>{project.liveLabel[raw]}</span>
                      <ArrowRight
                        className="size-4 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </Magnetic>
                )}
              </div>

              {project.demoNote && (
                <div
                  className="motion-enter mt-6 flex max-w-3xl items-start gap-3 rounded-xl border border-border border-s-2 border-s-primary bg-card/70 px-4 py-3 text-[0.91rem] font-medium leading-relaxed text-foreground shadow-2xs backdrop-blur-xs"
                  style={enterStyle(220, 12)}
                >
                  <Info
                    className="mt-0.5 size-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <p>{project.demoNote[raw]}</p>
                </div>
              )}
            </header>

            {/* Perspective Browser Frame Cover Showcase */}
            <div aria-label={project.images.coverAlt[raw]}>
              <HeroShowcase
                browserLabel={project.browserLabel}
                coverAlt={project.images.coverAlt[raw]}
                cover={
                  project.images.cover
                    ? {
                        src: project.images.cover.src,
                        alt: project.images.cover.alt[raw],
                        width: project.images.cover.width,
                        height: project.images.cover.height,
                      }
                    : null
                }
                waCoverCopy={copy.work.waCover}
                inspectLabel={copy.caseStudy.inspect}
                openImageLabel={copy.caseStudy.openImage}
              />
            </div>
          </div>
        </section>

        {/* Main Editorial Content + Desktop Sticky Mini TOC */}
        <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_196px] xl:gap-12">
            <div className="min-w-0 space-y-16 sm:space-y-20">
              {/* Problem & Solution Two-Column Narrative */}
              <section id="narrative" className="scroll-mt-24">
                <NarrativeSplit
                  problemTitle={copy.work.problemTitle}
                  problemBody={project.problem[raw]}
                  solutionTitle={copy.work.solutionTitle}
                  solutionBody={project.solution[raw]}
                />
              </section>

              {/* Key Features Asymmetric Bento Grid */}
              <section id="features" className="scroll-mt-24">
                <SectionHeading
                  num={featuresNum}
                  title={copy.work.featuresTitle}
                  count={localizedFeatures.length}
                />
                <FeaturesBento features={localizedFeatures} />
              </section>

              {/* Optional Honest Scope Limits (e.g. wa-platform) */}
              {project.scopeLimits && scopeNum && (
                <section id="scope" className="scroll-mt-24">
                  <Reveal y={18}>
                    <div className="relative overflow-hidden rounded-2xl border border-border-strong/75 bg-surface-2/45 p-6 sm:p-8">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent"
                      />

                      <div className="flex items-start gap-3">
                        <span
                          className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-card text-accent-text shadow-2xs"
                          aria-hidden="true"
                        >
                          <ShieldAlert className="size-4" />
                        </span>
                        <div>
                          <span
                            dir="ltr"
                            className="block font-mono text-[0.72rem] font-semibold tracking-wider text-accent-text"
                          >
                            {scopeNum}
                          </span>
                          <h2 className="font-heading text-xl font-bold tracking-[var(--heading-tracking)] text-foreground">
                            {project.scopeLimits.title[raw]}
                          </h2>
                        </div>
                      </div>

                      <Stagger
                        as="ul"
                        stagger={0.06}
                        amount={0.12}
                        className="mt-6 grid gap-3 sm:grid-cols-2"
                      >
                        {project.scopeLimits.items[raw].map((item) => (
                          <StaggerItem key={item} as="li" y={10}>
                            <div className="flex h-full items-start gap-3 rounded-xl border border-border/80 bg-card/85 px-4 py-3.5 text-[0.93rem] leading-relaxed text-muted-foreground shadow-2xs">
                              <span
                                aria-hidden="true"
                                className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-md border border-border bg-surface-2 text-muted-foreground"
                              >
                                <Minus className="size-3" />
                              </span>
                              <span>{item}</span>
                            </div>
                          </StaggerItem>
                        ))}
                      </Stagger>
                    </div>
                  </Reveal>
                </section>
              )}

              {/* Tech Stack Chips + Ambient Marquee */}
              <section id="stack" className="scroll-mt-24">
                <SectionHeading
                  num={stackNum}
                  title={copy.work.stackTitle}
                  count={project.techStack.length}
                />
                <TechStackBand
                  items={project.techStack}
                  ariaLabel={copy.work.stackTitle}
                />
              </section>

              {/* Gallery + Floating Phone Mockup + Lightbox */}
              {project.images.gallery.length > 0 && galleryNum && (
                <section id="gallery" className="scroll-mt-24">
                  <SectionHeading
                    num={galleryNum}
                    title={copy.work.galleryTitle}
                    count={project.images.gallery.length}
                  />
                  <ProjectGallery
                    browserLabel={project.browserLabel}
                    desktopShots={desktopShots}
                    mobileShots={mobileShots}
                    labels={{
                      desktopView: copy.work.desktopView,
                      mobileView: copy.work.mobileView,
                      inspect: copy.caseStudy.inspect,
                      openImage: copy.caseStudy.openImage,
                    }}
                  />
                </section>
              )}
            </div>

            {/* Desktop Sticky Mini Table of Contents */}
            <StickyToc label={copy.caseStudy.tocLabel} items={tocItems} />
          </div>
        </div>

        <div className="section-divider" aria-hidden="true" />

        {/* Next Project Hover Image Reveal + Contact CTA Band */}
        <div className="mx-auto max-w-[1160px] px-4 pb-16 sm:px-6 sm:pb-24">
          <NextProjectBand
            nextProject={{
              slug: nextProject.slug,
              href: localePath(raw, `/work/${nextProject.slug}`),
              title: nextProject.title[raw],
              summary: nextProject.summary[raw],
              browserLabel: nextProject.browserLabel,
              tags: nextProject.tags.map((tag) => tag.label[raw]),
              cover: nextProject.images.cover
                ? {
                    src: nextProject.images.cover.src,
                    alt: nextProject.images.cover.alt[raw],
                  }
                : null,
              coverAlt: nextProject.images.coverAlt[raw],
            }}
            contactHref={localePath(raw, "/contact")}
            waCoverCopy={copy.work.waCover}
            labels={{
              nextProjectLabel: copy.work.nextProjectLabel,
              caseStudy: copy.work.caseStudy,
              contactCtaTitle: copy.work.contactCtaTitle,
              contactCtaBody: copy.work.contactCtaBody,
              contactCtaButton: copy.work.contactCtaButton,
            }}
          />
        </div>
      </article>
    </CaseStudyLightboxProvider>
  );
}
