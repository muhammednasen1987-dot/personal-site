"use client";

import { useCallback, useRef, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { BrowserFrame, PhoneFrame } from "@/components/browser-frame";
import {
  SPRING_GENTLE,
  useFinePointer,
  useMotionReduced,
} from "@/components/motion";
import { WaPlatformCover } from "@/components/wa-platform-cover";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export type HeroShowcaseProps = {
  dir: "rtl" | "ltr";
  ariaLabel: string;
  caseStudyLabel: string;
  waCoverCopy: Dictionary["work"]["waCover"];
  tabib: {
    title: string;
    browserLabel: string;
    coverSrc: string;
    coverAlt: string;
    href: string;
  };
  khaled: {
    title: string;
    mobileSrc: string;
    mobileAlt: string;
    href: string;
  };
  waPlatform: {
    title: string;
    browserLabel: string;
    coverAlt: string;
    href: string;
  };
};

export function HomeHeroShowcase({
  dir,
  ariaLabel,
  caseStudyLabel,
  waCoverCopy,
  tabib,
  khaled,
  waPlatform,
}: HeroShowcaseProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const finePointer = useFinePointer();
  const reduced = useMotionReduced();
  const interactive = finePointer && !reduced;
  const isRtl = dir === "rtl";

  // Normalized pointer coordinates in [-1, 1]
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, SPRING_GENTLE);
  const smoothY = useSpring(pointerY, SPRING_GENTLE);

  // Subtle 3D tilt for the stage
  const stageRotateY = useTransform(smoothX, [-1, 1], [-4.5, 4.5]);
  const stageRotateX = useTransform(smoothY, [-1, 1], [3.5, -3.5]);

  // Distinct parallax depths across the 3 stacked cards
  const backX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const backY = useTransform(smoothY, [-1, 1], [-6, 6]);

  const midX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const midY = useTransform(smoothY, [-1, 1], [-10, 10]);

  const frontX = useTransform(smoothX, [-1, 1], [-20, 20]);
  const frontY = useTransform(smoothY, [-1, 1], [-13, 13]);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!interactive || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerX.set(Math.max(-1, Math.min(1, nx)));
      pointerY.set(Math.max(-1, Math.min(1, ny)));
    },
    [interactive, pointerX, pointerY]
  );

  const handlePointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  const enterDelay = (ms: number) =>
    ({ "--enter-delay": `${ms}ms`, "--enter-y": "18px" }) as CSSProperties;

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className="relative w-full min-w-0"
    >
      {/* Desktop 3D floating stack with mouse parallax */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative mx-auto hidden h-[455px] w-full max-w-[550px] [perspective:1200px] lg:block xl:h-[480px]"
      >
        {/* Subtle ambient backing glow anchoring the floating frames */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full opacity-90 blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 46% 38%, var(--hero-glow-1), transparent 62%), radial-gradient(circle at 72% 74%, var(--hero-glow-2), transparent 60%)",
          }}
        />

        <motion.div
          style={
            interactive
              ? {
                  rotateX: stageRotateX,
                  rotateY: stageRotateY,
                  transformStyle: "preserve-3d",
                }
              : undefined
          }
          className="relative h-full w-full"
        >
          {/* Card 1 (Main top-centerpiece): Tabib desktop workspace */}
          <motion.div
            style={interactive ? { x: backX, y: backY } : undefined}
            className="absolute top-[2px] start-[6%] z-20 w-[85%]"
          >
            <div className="motion-enter" style={enterDelay(260)}>
              <div className="hero-float">
                <Link
                  href={tabib.href}
                  aria-label={`${tabib.title} — ${caseStudyLabel}`}
                  className={cn(
                    "group block rounded-xl transition-[transform,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                    isRtl
                      ? "[transform:rotateY(5deg)_rotateX(2deg)_rotateZ(0.7deg)] hover:[transform:rotateY(2deg)_rotateX(1deg)_rotateZ(0deg)_translateY(-4px)]"
                      : "[transform:rotateY(-5deg)_rotateX(2deg)_rotateZ(-0.7deg)] hover:[transform:rotateY(-2deg)_rotateX(1deg)_rotateZ(0deg)_translateY(-4px)]"
                  )}
                >
                  <BrowserFrame
                    label={tabib.browserLabel}
                    className="hero-frame-shadow border-border-strong/80 transition-colors duration-200 group-hover:border-primary-border"
                  >
                    <Image
                      src={tabib.coverSrc}
                      alt={tabib.coverAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 480px"
                      className="object-cover object-top dark:brightness-[0.94] dark:contrast-[1.03]"
                    />
                  </BrowserFrame>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Card 2 (Bottom-end overlap): wa-platform live token-native architecture */}
          <motion.div
            style={interactive ? { x: midX, y: midY } : undefined}
            className="absolute bottom-[2px] end-0 z-30 w-[65%]"
          >
            <div className="motion-enter" style={enterDelay(360)}>
              <div className="hero-float-alt">
                <Link
                  href={waPlatform.href}
                  aria-label={`${waPlatform.title} — ${caseStudyLabel}`}
                  className={cn(
                    "group block rounded-xl transition-[transform,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                    isRtl
                      ? "[transform:rotateY(3deg)_rotateX(1.5deg)_rotateZ(-1.3deg)] hover:[transform:rotateY(1deg)_rotateX(0.5deg)_rotateZ(0deg)_translateY(-4px)]"
                      : "[transform:rotateY(-3deg)_rotateX(1.5deg)_rotateZ(1.3deg)] hover:[transform:rotateY(-1deg)_rotateX(0.5deg)_rotateZ(0deg)_translateY(-4px)]"
                  )}
                >
                  <BrowserFrame
                    label={waPlatform.browserLabel}
                    className="hero-frame-shadow-secondary border-border-strong/80 transition-colors duration-200 group-hover:border-primary-border"
                  >
                    <WaPlatformCover
                      copy={waCoverCopy}
                      alt={waPlatform.coverAlt}
                      variant="card"
                    />
                  </BrowserFrame>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Card 3 (Bottom-start foreground phone): Khaled's Lessons mobile view */}
          <motion.div
            style={interactive ? { x: frontX, y: frontY } : undefined}
            className="absolute bottom-[12px] start-0 z-40 w-[134px] xl:w-[142px]"
          >
            <div className="motion-enter" style={enterDelay(450)}>
              <div
                className="hero-float"
                style={{ animationDelay: "-3.2s" }}
              >
                <Link
                  href={khaled.href}
                  aria-label={`${khaled.title} — ${caseStudyLabel}`}
                  className={cn(
                    "group block rounded-[22px] transition-transform duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                    isRtl
                      ? "[transform:rotateZ(2.6deg)] hover:[transform:rotateZ(0deg)_translateY(-6px)]"
                      : "[transform:rotateZ(-2.6deg)] hover:[transform:rotateZ(0deg)_translateY(-6px)]"
                  )}
                >
                  <PhoneFrame className="hero-frame-shadow-secondary max-w-none rounded-[22px] border border-border-strong bg-surface-2/95 p-1.5 transition-colors duration-200 group-hover:border-primary-border">
                    <div className="relative aspect-[9/16.2] w-full overflow-hidden rounded-[15px]">
                      <Image
                        src={khaled.mobileSrc}
                        alt={khaled.mobileAlt}
                        fill
                        priority
                        sizes="160px"
                        className="object-cover object-top dark:brightness-[0.95] dark:contrast-[1.03]"
                      />
                    </div>
                  </PhoneFrame>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile / tablet clean stacked peek showcase */}
      <div className="mx-auto max-w-[540px] lg:hidden">
        <div className="motion-enter relative" style={enterDelay(280)}>
          <Link
            href={tabib.href}
            aria-label={`${tabib.title} — ${caseStudyLabel}`}
            className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrowserFrame
              label={tabib.browserLabel}
              className="hero-frame-shadow border-border-strong/75"
            >
              <Image
                src={tabib.coverSrc}
                alt={tabib.coverAlt}
                fill
                priority
                sizes="(max-width: 640px) 92vw, 540px"
                className="object-cover object-top dark:brightness-[0.94] dark:contrast-[1.03]"
              />
            </BrowserFrame>
          </Link>

          {/* Compact mobile phone peek nestled inside the lower-end corner */}
          <Link
            href={khaled.href}
            aria-label={`${khaled.title} — ${caseStudyLabel}`}
            className={cn(
              "group absolute -bottom-5 end-2 z-20 block w-[98px] rounded-[18px] ring-2 ring-background/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:-bottom-6 sm:end-4 sm:w-[118px]",
              isRtl ? "-rotate-2" : "rotate-2"
            )}
          >
            <PhoneFrame className="hero-frame-shadow-secondary max-w-none rounded-[18px] border border-border-strong bg-surface-2 p-1">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[12px]">
                <Image
                  src={khaled.mobileSrc}
                  alt={khaled.mobileAlt}
                  fill
                  sizes="120px"
                  className="object-cover object-top dark:brightness-[0.95] dark:contrast-[1.03]"
                />
              </div>
            </PhoneFrame>
          </Link>
        </div>

        <div className="motion-enter mt-9 sm:mt-11" style={enterDelay(360)}>
          <Link
            href={waPlatform.href}
            aria-label={`${waPlatform.title} — ${caseStudyLabel}`}
            className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BrowserFrame
              label={waPlatform.browserLabel}
              className="hero-frame-shadow-secondary border-border-strong/75"
            >
              <WaPlatformCover
                copy={waCoverCopy}
                alt={waPlatform.coverAlt}
                variant="card"
              />
            </BrowserFrame>
          </Link>
        </div>
      </div>
    </div>
  );
}
