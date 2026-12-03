"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Maximize2 } from "lucide-react";
import { BrowserFrame } from "@/components/browser-frame";
import { WaPlatformCover } from "@/components/wa-platform-cover";
import { useMotionReduced } from "@/components/motion";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useCaseStudyLightbox } from "./lightbox-context";

type HeroCoverImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function HeroShowcase({
  browserLabel,
  coverAlt,
  cover,
  waCoverCopy,
  inspectLabel,
  openImageLabel,
}: {
  browserLabel: string;
  coverAlt: string;
  cover: HeroCoverImage | null;
  waCoverCopy: Dictionary["work"]["waCover"];
  inspectLabel: string;
  openImageLabel: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduced = useMotionReduced();
  const lightbox = useCaseStudyLightbox();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Gentle perspective settle on entry + subtle depth drift as user scrolls past
  const rotateX = useTransform(scrollYProgress, [0, 0.35, 1], [5, 0, -2]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [16, 0, -14]);
  const scale = useTransform(scrollYProgress, [0, 0.35, 1], [0.975, 1, 0.992]);

  const enterStyle = {
    "--enter-delay": "180ms",
    "--enter-y": "24px",
    "--enter-duration": "720ms",
  } as CSSProperties;

  const canInspect = Boolean(cover && lightbox && lightbox.slideCount > 0);

  return (
    <div
      ref={containerRef}
      className="motion-enter relative mt-10 sm:mt-12"
      style={enterStyle}
    >
      {/* Subtle ambient glow behind the framed showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-6 -bottom-4 -z-10 overflow-hidden rounded-3xl sm:-inset-x-4"
      >
        <div
          className="absolute inset-x-[12%] top-0 h-[72%] rounded-full opacity-75 blur-3xl dark:opacity-90"
          style={{
            background:
              "radial-gradient(ellipse at center, var(--hero-glow-1) 0%, var(--hero-glow-2) 52%, transparent 76%)",
          }}
        />
      </div>

      <motion.div
        style={
          reduced
            ? undefined
            : {
                rotateX,
                y,
                scale,
                transformPerspective: 1400,
                transformOrigin: "50% 40%",
              }
        }
        className="relative"
      >
        {/* Top specular hairline accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/75 to-transparent"
        />

        <BrowserFrame
          label={browserLabel}
          className="hero-frame-shadow border-border-strong/80 bg-card"
          viewportClassName={cn(
            cover
              ? "aspect-[16/10]"
              : "aspect-auto min-h-[280px] sm:aspect-[16/9]"
          )}
        >
          {cover ? (
            canInspect ? (
              <button
                type="button"
                onClick={() => lightbox?.openBySrc(cover.src)}
                aria-label={`${openImageLabel}: ${cover.alt}`}
                className="group relative block h-full w-full cursor-zoom-in overflow-hidden text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              >
                <Image
                  src={cover.src}
                  alt={cover.alt}
                  fill
                  priority
                  sizes="(max-width: 1160px) 100vw, 1112px"
                  className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute end-2 bottom-2 inline-flex items-center gap-1 rounded-md border border-border-strong bg-card/92 px-2 py-0.5 text-[0.7rem] font-semibold text-foreground shadow-sm backdrop-blur-md opacity-90 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-primary-border group-hover:text-accent-text group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 sm:end-3.5 sm:bottom-3.5 sm:gap-1.5 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-xs sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                >
                  <Maximize2 className="size-3 sm:size-3.5" />
                  <span>{inspectLabel}</span>
                </span>
              </button>
            ) : (
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                priority
                sizes="(max-width: 1160px) 100vw, 1112px"
                className="object-cover object-top"
              />
            )
          ) : (
            <WaPlatformCover
              copy={waCoverCopy}
              alt={coverAlt}
              variant="hero"
            />
          )}
        </BrowserFrame>
      </motion.div>
    </div>
  );
}
