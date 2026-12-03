"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, CheckCircle2, Layers } from "lucide-react";
import {
  EASE_OUT_EXPO,
  Reveal,
  SpotlightCard,
  useIsRtl,
  useMotionReduced,
  useRevealPhase,
} from "@/components/motion";

export function NarrativeSplit({
  problemTitle,
  problemBody,
  solutionTitle,
  solutionBody,
}: {
  problemTitle: string;
  problemBody: string;
  solutionTitle: string;
  solutionBody: string;
}) {
  const bridgeRef = useRef<HTMLDivElement | null>(null);
  const reduced = useMotionReduced();
  const isRtl = useIsRtl();
  const phase = useRevealPhase(bridgeRef, { once: true, amount: 0.05, reduced });
  const lineHidden = phase === "hidden" && !reduced;

  return (
    <div
      ref={bridgeRef}
      className="relative grid gap-0 md:grid-cols-[minmax(0,1fr)_68px_minmax(0,1fr)] md:items-stretch"
    >
      {/* 01 · Problem */}
      <Reveal x={-14} y={10} amount={0.05} duration={0.56} className="flex">
        <article className="surface-card relative flex w-full flex-col overflow-hidden bg-card/90 p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-strong to-transparent"
          />
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-muted-foreground">
              <span
                className="inline-flex size-7 items-center justify-center rounded-lg border border-border-strong bg-surface-2 text-muted-foreground"
                aria-hidden="true"
              >
                <Layers className="size-3.5" />
              </span>
              <span dir="ltr">01</span>
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-8 rounded-full bg-border-strong/70"
            />
          </div>

          <h2 className="mt-5 font-heading text-xl font-bold tracking-[var(--heading-tracking)] text-foreground sm:text-[1.35rem]">
            {problemTitle}
          </h2>
          <p className="mt-3.5 text-[0.96rem] leading-relaxed text-muted-foreground">
            {problemBody}
          </p>
        </article>
      </Reveal>

      {/* Connecting accent bridge (vertical on mobile, horizontal on desktop) */}
      <div
        aria-hidden="true"
        className="relative flex items-center justify-center py-2.5 md:py-0"
      >
        {/* Mobile vertical line */}
        <div className="relative flex flex-col items-center md:hidden">
          <motion.span
            initial={false}
            animate={lineHidden ? { scaleY: 0, opacity: 0.2 } : { scaleY: 1, opacity: 1 }}
            transition={
              lineHidden || reduced
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }
            }
            style={{ transformOrigin: "top center" }}
            className="h-7 w-[2px] rounded-full bg-gradient-to-b from-border-strong via-primary to-primary"
          />
          <span className="my-1 inline-flex size-8 items-center justify-center rounded-full border border-primary-border bg-primary-soft text-accent-text shadow-xs">
            <ArrowDown className="size-3.5" />
          </span>
          <motion.span
            initial={false}
            animate={lineHidden ? { scaleY: 0, opacity: 0.2 } : { scaleY: 1, opacity: 1 }}
            transition={
              lineHidden || reduced
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.26, ease: EASE_OUT_EXPO }
            }
            style={{ transformOrigin: "top center" }}
            className="h-4 w-[2px] rounded-full bg-gradient-to-b from-primary to-primary/20"
          />
        </div>

        {/* Desktop horizontal line + glowing direction node */}
        <div className="relative hidden w-full items-center justify-center md:flex">
          <span
            aria-hidden="true"
            className="absolute start-0 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-border-strong"
          />
          <motion.span
            initial={false}
            animate={lineHidden ? { scaleX: 0, opacity: 0.2 } : { scaleX: 1, opacity: 1 }}
            transition={
              lineHidden || reduced
                ? { duration: 0 }
                : { duration: 0.72, delay: 0.14, ease: EASE_OUT_EXPO }
            }
            style={{
              transformOrigin: isRtl ? "right center" : "left center",
            }}
            className="absolute inset-x-0.5 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-border-strong via-primary to-primary rtl:bg-gradient-to-l"
          />
          <span
            aria-hidden="true"
            className="absolute end-0 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-primary"
          />
          <motion.span
            initial={false}
            animate={
              lineHidden
                ? { scale: 0.6, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={
              lineHidden || reduced
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.28, ease: EASE_OUT_EXPO }
            }
            className="relative z-10 inline-flex size-8 items-center justify-center rounded-full border border-primary-border bg-card text-accent-text shadow-sm ring-[5px] ring-background"
          >
            <ArrowRight className="size-3.5 rtl:rotate-180" />
          </motion.span>
        </div>
      </div>

      {/* 02 · Solution */}
      <Reveal x={14} y={10} amount={0.05} delay={0.08} duration={0.56} className="flex">
        <SpotlightCard
          as="article"
          className="relative flex w-full flex-col border-primary-border/75 p-6 sm:p-8"
        >
          {/* Luminous top primary beam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-[2px] bg-gradient-to-r from-primary/80 via-secondary-accent/60 to-transparent rtl:bg-gradient-to-l"
          />
          {/* Faint corner accent glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-10 -top-10 size-40 rounded-full opacity-55 blur-2xl"
            style={{
              background:
                "radial-gradient(circle, var(--hero-glow-1) 0%, transparent 72%)",
            }}
          />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-accent-text">
              <span
                className="inline-flex size-7 items-center justify-center rounded-lg border border-primary-border bg-primary-soft text-accent-text"
                aria-hidden="true"
              >
                <CheckCircle2 className="size-3.5" />
              </span>
              <span dir="ltr">02</span>
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-10 rounded-full bg-gradient-to-r from-primary to-secondary-accent rtl:bg-gradient-to-l"
            />
          </div>

          <h2 className="relative z-10 mt-5 font-heading text-xl font-bold tracking-[var(--heading-tracking)] text-foreground sm:text-[1.35rem]">
            {solutionTitle}
          </h2>
          <p className="relative z-10 mt-3.5 text-[0.96rem] leading-relaxed text-muted-foreground">
            {solutionBody}
          </p>
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
