"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  EASE_OUT_EXPO,
  SpotlightCard,
  useMotionReduced,
  useRevealPhase,
} from "@/components/motion";
import { cn } from "@/lib/utils";

export type ProcessStep = {
  readonly num: string;
  readonly title: string;
  readonly body: string;
};

export function HomeProcessTimeline({
  steps,
}: {
  steps: readonly ProcessStep[];
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rawReduced = useMotionReduced();
  const [mounted, setMounted] = useState(false);
  const reduced = mounted && rawReduced;

  const revealPhase = useRevealPhase(containerRef, {
    once: true,
    amount: 0.1,
    reduced,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 88%", "end 82%"],
  });

  // Monotonic high-water progress so the beam draws smoothly on scroll and
  // stays cleanly completed once reached (matching Reveal once={true}).
  const highWater = useMotionValue(0);
  const smoothProgress = useSpring(highWater, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.002,
  });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (reduced) {
      highWater.jump(1);
      setProgress(1);
      return;
    }
    const initial = scrollYProgress.get();
    if (initial > highWater.get()) {
      highWater.set(initial);
    }
  }, [mounted, reduced, scrollYProgress, highWater]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!mounted || reduced) return;
    if (latest > highWater.get()) {
      highWater.set(latest);
    }
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (mounted && !reduced) {
      setProgress(latest);
    }
  });

  const effectiveProgress = reduced ? 1 : progress;
  const isHidden = revealPhase === "hidden" && !reduced;
  const stepCount = steps.length;

  return (
    <div ref={containerRef} className="relative mt-10">
      {/* Desktop horizontal connecting rail running behind the 4 numbered nodes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12.5%] top-[21px] hidden h-[2px] overflow-hidden rounded-full bg-border/90 lg:block"
      >
        <motion.div
          style={{
            scaleX: reduced ? 1 : smoothProgress,
          }}
          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-primary via-accent-text to-secondary-accent will-change-transform rtl:origin-right rtl:bg-gradient-to-l"
        />
      </div>

      <ol className="grid grid-cols-1 gap-5 lg:grid-cols-4 lg:gap-5">
        {steps.map((step, index) => {
          const threshold =
            stepCount > 1 ? (index / (stepCount - 1)) * 0.8 + 0.04 : 0.04;
          const nextThreshold =
            stepCount > 1
              ? ((index + 1) / (stepCount - 1)) * 0.8 + 0.04
              : 1;
          const isLit = effectiveProgress >= threshold;
          const isLast = index === stepCount - 1;

          return (
            <TimelineStepItem
              key={step.num}
              step={step}
              index={index}
              isLit={isLit}
              isLast={isLast}
              isHidden={isHidden}
              reduced={reduced}
              smoothProgress={smoothProgress}
              segmentStart={threshold}
              segmentEnd={nextThreshold}
            />
          );
        })}
      </ol>
    </div>
  );
}

function TimelineStepItem({
  step,
  index,
  isLit,
  isLast,
  isHidden,
  reduced,
  smoothProgress,
  segmentStart,
  segmentEnd,
}: {
  step: ProcessStep;
  index: number;
  isLit: boolean;
  isLast: boolean;
  isHidden: boolean;
  reduced: boolean;
  smoothProgress: MotionValue<number>;
  segmentStart: number;
  segmentEnd: number;
}) {
  const segmentScaleY = useTransform(
    smoothProgress,
    [segmentStart, segmentEnd],
    [0, 1]
  );

  return (
    <motion.li
      initial={false}
      animate={
        isHidden
          ? { opacity: 0, y: 16, filter: "blur(4px)" }
          : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      transition={
        isHidden || reduced
          ? { duration: 0 }
          : { duration: 0.52, delay: index * 0.08, ease: EASE_OUT_EXPO }
      }
      className="relative grid grid-cols-[44px_1fr] items-start gap-3.5 lg:flex lg:flex-col lg:items-center lg:gap-0"
    >
      {/* Mobile / tablet vertical segment connecting this node to the next */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute start-[21px] top-[44px] -bottom-5 w-[2px] overflow-hidden rounded-full bg-border/90 lg:hidden"
        >
          <motion.div
            style={{
              scaleY: reduced ? 1 : segmentScaleY,
            }}
            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-primary via-accent-text to-secondary-accent will-change-transform"
          />
        </div>
      )}

      {/* Numbered milestone node */}
      <div className="relative z-10 flex shrink-0 flex-col items-center">
        <span
          dir="ltr"
          className={cn(
            "relative flex size-11 items-center justify-center rounded-full border font-mono text-xs font-bold tracking-wider transition-all duration-300 ease-[var(--ease-out-expo)] motion-reduce:transition-none",
            isLit
              ? "scale-105 border-primary bg-primary text-primary-foreground shadow-[0_0_0_5px_var(--focus-ring-halo)] motion-reduce:scale-100"
              : "border-border-strong bg-card text-foreground shadow-xs"
          )}
        >
          {step.num}
        </span>

        {/* Desktop vertical drop connector from node to card */}
        <span
          aria-hidden="true"
          className={cn(
            "hidden h-5 w-px transition-colors duration-300 lg:block",
            isLit ? "bg-primary/70" : "bg-border"
          )}
        />
      </div>

      {/* Step detail card */}
      <SpotlightCard
        as="div"
        className={cn(
          "relative w-full min-w-0 flex-1 transition-[border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-border-strong motion-reduce:transition-none motion-reduce:hover:translate-y-0",
          isLit && "border-primary-border/80"
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-6 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/75 to-transparent transition-opacity duration-300",
            isLit ? "opacity-100" : "opacity-0"
          )}
        />

        <div className="relative z-10 flex h-full flex-col gap-2.5 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-heading text-[1.06rem] font-semibold leading-snug text-foreground">
              {step.title}
            </h3>
            <span
              aria-hidden="true"
              className={cn(
                "mt-2 size-1.5 shrink-0 rounded-full transition-all duration-300",
                isLit
                  ? "bg-primary shadow-[0_0_0_3px_var(--focus-ring-halo)]"
                  : "bg-border-strong"
              )}
            />
          </div>
          <p className="text-[0.91rem] leading-relaxed text-muted-foreground">
            {step.body}
          </p>
        </div>
      </SpotlightCard>
    </motion.li>
  );
}
