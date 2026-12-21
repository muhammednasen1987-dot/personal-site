import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HomeHeroShowcase } from "@/components/home-hero-showcase";
import { Magnetic, Marquee, TextRotate } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const SITE_TECH_STACK = ["Next.js", "TypeScript", "Tailwind CSS"] as const;

function buildHeroTechList(): readonly string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];

  for (const tech of SITE_TECH_STACK) {
    if (!seen.has(tech)) {
      seen.add(tech);
      ordered.push(tech);
    }
  }

  for (const project of getProjects()) {
    for (const tech of project.techStack) {
      if (!seen.has(tech)) {
        seen.add(tech);
        ordered.push(tech);
      }
    }
  }

  return ordered;
}

const HERO_TECH_LIST = buildHeroTechList();

function enterStyle(delayMs: number, yPx = 14): CSSProperties {
  return {
    "--enter-delay": `${delayMs}ms`,
    "--enter-y": `${yPx}px`,
  } as CSSProperties;
}

export function HomeHero({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Dictionary;
}) {
  const tabib = getProjectBySlug("tabib");
  const restaurant = getProjectBySlug("qr-menu");
  const vitrin = getProjectBySlug("vitrin");

  const restaurantMobile =
    restaurant?.images.gallery.find((img) => img.src.endsWith("mobile-menu.webp"));

  const hasShowcase = Boolean(
    tabib?.images.cover && restaurant && restaurantMobile && vitrin?.images.cover
  );

  return (
    <section className="aurora-surface relative -mt-[66px] overflow-hidden pt-[66px] sm:-mt-[74px] sm:pt-[74px]">
      {/* Slow-drifting aurora gradient mesh */}
      <div className="aurora-layer" aria-hidden="true">
        <div className="aurora-orb aurora-orb-primary" />
        <div className="aurora-orb aurora-orb-secondary" />
        <div className="aurora-orb aurora-orb-tertiary" />
      </div>

      {/* Tactile low-opacity SVG grain overlay behind foreground content */}
      <div className="grain-layer z-[1]" aria-hidden="true" />

      {/* Subtle bottom fade into body background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-t from-background to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-4 pt-9 pb-14 sm:px-6 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-10 xl:gap-12">
          {/* Start column: choreographed copy, CTAs, and tech marquee */}
          <div className="min-w-0">
            {/* 1. Status + location badges */}
            <div
              className="motion-enter mb-5 flex flex-wrap items-center gap-2.5"
              style={enterStyle(0, 12)}
            >
              <span className="status-pill">
                <span
                  className="relative flex size-2 shrink-0 items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-dot opacity-55 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-status-dot" />
                </span>
                <span>{copy.home.status}</span>
              </span>
              <span className="meta-tag">{copy.home.eyebrow}</span>
            </div>

            {/* 2. Headline with staggered lines + accessible rotating gradient phrase */}
            <h1 className="heading-hero [text-wrap:normal] text-[clamp(1.85rem,6.2vw,2.35rem)] leading-[1.15] text-foreground sm:text-[clamp(2.15rem,4.4vw,2.72rem)] lg:text-[clamp(2.1rem,3.1vw,2.76rem)] rtl:leading-[1.28]">
              <span className="sr-only">{copy.home.headline}</span>

              {copy.home.headlineStaticBefore ? (
                <span
                  aria-hidden="true"
                  className="motion-enter block"
                  style={enterStyle(80, 16)}
                >
                  {copy.home.headlineStaticBefore}
                </span>
              ) : null}

              <span
                aria-hidden="true"
                className="motion-enter block"
                style={enterStyle(copy.home.headlineStaticBefore ? 155 : 80, 16)}
              >
                <TextRotate
                  words={copy.home.headlineRotating}
                  className="text-gradient sm:whitespace-nowrap"
                  srText=""
                />
              </span>

              {copy.home.headlineStaticAfter ? (
                <span
                  aria-hidden="true"
                  className="motion-enter block sm:whitespace-nowrap"
                  style={enterStyle(155, 16)}
                >
                  {copy.home.headlineStaticAfter}
                </span>
              ) : null}
            </h1>

            {/* 3. Lead copy */}
            <p
              className="motion-enter mt-5 max-w-[540px] text-[clamp(0.99rem,1.25vw,1.1rem)] text-muted-foreground"
              style={enterStyle(230, 14)}
            >
              {copy.home.lead}
            </p>

            {/* 4. Primary & secondary CTAs */}
            <div
              className="motion-enter mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={enterStyle(300, 14)}
            >
              <Magnetic
                strength={0.18}
                maxOffset={6}
                className="w-full sm:w-auto"
              >
                <Link
                  href={localePath(locale, "/contact")}
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "w-full sm:w-auto"
                  )}
                >
                  <span>{copy.home.primary}</span>
                  <ArrowRight
                    className="size-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
              <Link
                href={localePath(locale, "/work")}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                <span>{copy.home.secondary}</span>
                <ArrowRight
                  className="size-4 rtl:rotate-180"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* 5. Real project + site tech marquee */}
            <div
              className="motion-enter mt-9 border-t border-border/70 pt-5"
              style={enterStyle(380, 12)}
            >
              <Marquee
                duration={36}
                gap={20}
                direction="auto"
                ariaLabel={copy.home.techMarqueeLabel}
              >
                {HERO_TECH_LIST.map((tech) => (
                  <span
                    key={tech}
                    dir="ltr"
                    className="inline-flex items-center gap-2.5 font-mono text-[0.76rem] font-medium whitespace-nowrap text-muted-foreground/90"
                  >
                    <span
                      className="size-1.5 shrink-0 rounded-full bg-primary/65"
                      aria-hidden="true"
                    />
                    <span>{tech}</span>
                  </span>
                ))}
              </Marquee>
            </div>
          </div>

          {/* End column: floating 3D stack of real project visuals */}
          {hasShowcase && tabib?.images.cover && restaurant && restaurantMobile && vitrin?.images.cover ? (
            <HomeHeroShowcase
              dir={copy.dir}
              ariaLabel={copy.home.showcaseAriaLabel}
              caseStudyLabel={copy.work.caseStudy}
              tabib={{
                title: tabib.title[locale],
                browserLabel: tabib.browserLabel,
                coverSrc: tabib.images.cover.src,
                coverAlt: tabib.images.cover.alt[locale],
                href: localePath(locale, `/work/${tabib.slug}`),
              }}
              restaurant={{
                title: restaurant.title[locale],
                mobileSrc: restaurantMobile.src,
                mobileAlt: restaurantMobile.alt[locale],
                href: localePath(locale, `/work/${restaurant.slug}`),
              }}
              vitrin={{
                title: vitrin.title[locale],
                browserLabel: vitrin.browserLabel,
                coverSrc: vitrin.images.cover.src,
                coverAlt: vitrin.images.cover.alt[locale],
                href: localePath(locale, `/work/${vitrin.slug}`),
              }}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
