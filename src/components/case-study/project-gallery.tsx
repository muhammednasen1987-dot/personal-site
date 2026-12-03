"use client";

import Image from "next/image";
import { Maximize2, Monitor, Smartphone } from "lucide-react";
import { BrowserFrame, PhoneFrame } from "@/components/browser-frame";
import {
  Reveal,
  SpotlightCard,
  Stagger,
  StaggerItem,
} from "@/components/motion";
import { cn } from "@/lib/utils";
import { useCaseStudyLightbox, type LightboxSlide } from "./lightbox-context";

export type GalleryShot = LightboxSlide & {
  slideIndex: number;
};

export function ProjectGallery({
  browserLabel,
  desktopShots,
  mobileShots,
  labels,
}: {
  browserLabel: string;
  desktopShots: readonly GalleryShot[];
  mobileShots: readonly GalleryShot[];
  labels: {
    desktopView: string;
    mobileView: string;
    inspect: string;
    openImage: string;
  };
}) {
  const lightbox = useCaseStudyLightbox();

  if (desktopShots.length === 1 && mobileShots.length === 1) {
    const desktop = desktopShots[0];
    const mobile = mobileShots[0];
    return (
      <div className="mt-7 grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-stretch">
        <Reveal y={16} className="flex">
          <DesktopShotCard
            shot={desktop}
            browserLabel={browserLabel}
            indexLabel="01"
            desktopViewLabel={labels.desktopView}
            inspectLabel={labels.inspect}
            openImageLabel={labels.openImage}
            sizes="(max-width: 1024px) 100vw, 720px"
            onOpen={() => lightbox?.openAt(desktop.slideIndex)}
          />
        </Reveal>

        <Reveal y={16} delay={0.08} className="flex">
          <FloatingPhoneShowcase
            shots={[mobile]}
            compact
            mobileViewLabel={labels.mobileView}
            inspectLabel={labels.inspect}
            openImageLabel={labels.openImage}
            onOpen={(idx) => lightbox?.openAt(idx)}
          />
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mt-7 space-y-6 sm:space-y-8">
      {desktopShots.length > 0 && (
        <Stagger
          as="div"
          stagger={0.075}
          amount={0.08}
          className={cn(
            "grid gap-5 sm:gap-6",
            desktopShots.length > 1 ? "md:grid-cols-2" : "grid-cols-1"
          )}
        >
          {desktopShots.map((shot, idx) => (
            <StaggerItem key={shot.src} as="div" y={16} className="flex">
              <DesktopShotCard
                shot={shot}
                browserLabel={browserLabel}
                indexLabel={String(idx + 1).padStart(2, "0")}
                desktopViewLabel={labels.desktopView}
                inspectLabel={labels.inspect}
                openImageLabel={labels.openImage}
                sizes={
                  desktopShots.length > 1
                    ? "(max-width: 768px) 100vw, 460px"
                    : "(max-width: 1160px) 100vw, 900px"
                }
                onOpen={() => lightbox?.openAt(shot.slideIndex)}
              />
            </StaggerItem>
          ))}
        </Stagger>
      )}

      {mobileShots.length > 0 && (
        <Reveal y={16}>
          <FloatingPhoneShowcase
            shots={mobileShots}
            compact={false}
            mobileViewLabel={labels.mobileView}
            inspectLabel={labels.inspect}
            openImageLabel={labels.openImage}
            onOpen={(idx) => lightbox?.openAt(idx)}
          />
        </Reveal>
      )}
    </div>
  );
}

function DesktopShotCard({
  shot,
  browserLabel,
  indexLabel,
  desktopViewLabel,
  inspectLabel,
  openImageLabel,
  sizes,
  onOpen,
}: {
  shot: GalleryShot;
  browserLabel: string;
  indexLabel: string;
  desktopViewLabel: string;
  inspectLabel: string;
  openImageLabel: string;
  sizes: string;
  onOpen: () => void;
}) {
  return (
    <SpotlightCard
      as="div"
      className="group flex w-full flex-col p-3.5 transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-4"
    >
      <figure className="relative z-10 flex h-full flex-col gap-3">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Monitor className="size-3.5 text-accent-text" aria-hidden="true" />
            <span>{desktopViewLabel}</span>
          </div>
          <span
            dir="ltr"
            className="font-mono text-[0.72rem] font-medium text-muted-foreground"
          >
            {indexLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpen}
          aria-label={`${openImageLabel}: ${shot.alt}`}
          className="group/shot relative block w-full cursor-zoom-in rounded-xl text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          <BrowserFrame
            label={browserLabel}
            className="transition-colors duration-300 group-hover/shot:border-primary-border"
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              loading="eager"
              sizes={sizes}
              className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/shot:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/shot:scale-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute end-2 bottom-2 inline-flex items-center gap-1 rounded-md border border-border-strong bg-card/92 px-2 py-0.5 text-[0.7rem] font-semibold text-foreground shadow-sm backdrop-blur-md opacity-90 transition-all duration-300 group-hover/shot:-translate-y-0.5 group-hover/shot:border-primary-border group-hover/shot:text-accent-text group-hover/shot:opacity-100 motion-reduce:transition-none motion-reduce:group-hover/shot:translate-y-0 sm:end-2.5 sm:bottom-2.5 sm:gap-1.5 sm:rounded-lg sm:px-2.5 sm:py-1 sm:text-xs sm:opacity-0 sm:group-hover/shot:opacity-100 sm:group-focus-visible/shot:opacity-100"
            >
              <Maximize2 className="size-3" />
              <span>{inspectLabel}</span>
            </span>
          </BrowserFrame>
        </button>

        {shot.caption && (
          <figcaption className="mt-auto px-0.5 pt-0.5 text-[0.89rem] leading-relaxed text-muted-foreground">
            {shot.caption}
          </figcaption>
        )}
      </figure>
    </SpotlightCard>
  );
}

function FloatingPhoneShowcase({
  shots,
  compact,
  mobileViewLabel,
  inspectLabel,
  openImageLabel,
  onOpen,
}: {
  shots: readonly GalleryShot[];
  compact: boolean;
  mobileViewLabel: string;
  inspectLabel: string;
  openImageLabel: string;
  onOpen: (slideIndex: number) => void;
}) {
  return (
    <SpotlightCard
      as="div"
      className={cn(
        "relative w-full overflow-hidden",
        compact ? "flex flex-col items-center justify-center p-6" : "p-6 sm:p-9"
      )}
    >
      {/* Subtle architectural dot backdrop + ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--dot-color) 1.1px, transparent 1.1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 start-1/2 h-64 w-80 -translate-x-1/2 rounded-full opacity-70 blur-3xl rtl:translate-x-1/2"
        style={{
          background:
            "radial-gradient(circle, var(--hero-glow-1) 0%, var(--hero-glow-2) 55%, transparent 75%)",
        }}
      />
      <div className="grain-layer" aria-hidden="true" />

      {shots.length === 1 ? (
        <figure
          className={cn(
            "relative z-10 flex flex-col items-center gap-7 text-center",
            !compact &&
              "md:flex-row md:items-center md:justify-center md:gap-12 md:text-start"
          )}
        >
          <div className="relative flex flex-col items-center">
            <button
              type="button"
              onClick={() => onOpen(shots[0].slideIndex)}
              aria-label={`${openImageLabel}: ${shots[0].alt}`}
              className="group/phone hero-float relative block cursor-zoom-in rounded-[30px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"
            >
              <PhoneFrame
                className={cn(
                  "mx-0 hero-frame-shadow-secondary transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/phone:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover/phone:scale-100",
                  compact ? "max-w-[230px]" : "max-w-[244px] sm:max-w-[258px]"
                )}
              >
                <Image
                  src={shots[0].src}
                  alt={shots[0].alt}
                  width={shots[0].width}
                  height={shots[0].height}
                  loading="eager"
                  sizes="260px"
                  className="h-auto w-full"
                />
              </PhoneFrame>
            </button>
            {/* Soft floating elevation shadow */}
            <div
              aria-hidden="true"
              className="mt-4 h-3.5 w-36 rounded-full bg-foreground/12 blur-md dark:bg-primary/20"
            />
          </div>

          <div
            className={cn(
              "flex max-w-md flex-col items-center gap-3.5",
              !compact && "md:items-start"
            )}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-border bg-primary-soft/90 px-3 py-1 text-xs font-semibold text-accent-text">
              <Smartphone className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{mobileViewLabel}</span>
            </div>

            {shots[0].caption && (
              <figcaption className="text-[0.96rem] leading-relaxed text-foreground/90">
                {shots[0].caption}
              </figcaption>
            )}

            <button
              type="button"
              onClick={() => onOpen(shots[0].slideIndex)}
              className="mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-card/90 px-3.5 py-2 text-xs font-semibold text-foreground shadow-xs transition-colors hover:border-primary-border hover:bg-surface-2 hover:text-accent-text"
            >
              <Maximize2 className="size-3.5" aria-hidden="true" />
              <span>{inspectLabel}</span>
            </button>
          </div>
        </figure>
      ) : (
        <div className="relative z-10 flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-center md:gap-12">
          {shots.map((shot, idx) => (
            <figure
              key={shot.src}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full border border-primary-border bg-primary-soft/90 px-3 py-1 text-xs font-semibold text-accent-text">
                <Smartphone className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{mobileViewLabel}</span>
              </div>
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => onOpen(shot.slideIndex)}
                  aria-label={`${openImageLabel}: ${shot.alt}`}
                  className={cn(
                    "group/phone block cursor-zoom-in rounded-[30px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card",
                    idx % 2 === 0 ? "hero-float" : "hero-float-alt"
                  )}
                >
                  <PhoneFrame className="hero-frame-shadow-secondary transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/phone:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover/phone:scale-100">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="eager"
                      sizes="260px"
                      className="h-auto w-full"
                    />
                  </PhoneFrame>
                </button>
                <div
                  aria-hidden="true"
                  className="mt-4 h-3 w-32 rounded-full bg-foreground/12 blur-md dark:bg-primary/20"
                />
              </div>
              {shot.caption && (
                <figcaption className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {shot.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
    </SpotlightCard>
  );
}
