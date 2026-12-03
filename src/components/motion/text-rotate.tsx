"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO, useMotionReduced } from "./config";

export type TextRotateProps = {
  /** Ordered phrases to cycle through. Must contain at least one entry. */
  words: readonly string[];
  /** Cycle interval in milliseconds (default: 3200). */
  interval?: number;
  /** Class applied to the visible animated word (e.g. "text-gradient"). */
  className?: string;
  /** Class applied to the sizing container. */
  containerClassName?: string;
  /**
   * Static text exposed to screen readers. Defaults to joining `words`.
   * Pass an empty string `""` if a parent heading already exposes the full
   * accessible sentence via `sr-only`.
   */
  srText?: string;
};

/**
 * Accessible keyword/phrase cycler with zero layout shift.
 *
 * Keeps `aria-live="off"` so assistive tech is never interrupted, renders an
 * optional `sr-only` static text for screen readers/crawlers, reserves exact
 * max dimensions across all words via an overlaid inline-grid, and renders
 * statically under `prefers-reduced-motion`.
 */
export function TextRotate({
  words,
  interval = 3200,
  className,
  containerClassName,
  srText,
}: TextRotateProps) {
  const reduced = useMotionReduced();
  const [index, setIndex] = useState(0);

  const count = words.length;

  useEffect(() => {
    if (reduced || count <= 1) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, interval);

    return () => window.clearInterval(timer);
  }, [reduced, count, interval]);

  if (count === 0) return null;

  const activeWord = words[reduced ? 0 : index % count];
  const resolvedSrText = srText === undefined ? words.join(" · ") : srText;

  return (
    <span className={cn("inline-grid align-baseline", containerClassName)}>
      {resolvedSrText ? (
        <span className="sr-only">{resolvedSrText}</span>
      ) : null}

      {/* Invisible sizing stack locks max width & height to prevent CLS */}
      {words.map((word, idx) => (
        <span
          key={`sizer-${idx}`}
          aria-hidden="true"
          className={cn(
            "pointer-events-none invisible col-start-1 row-start-1 select-none",
            className
          )}
        >
          {word}
        </span>
      ))}

      <span
        aria-hidden="true"
        aria-live="off"
        className="relative col-start-1 row-start-1 inline-grid"
      >
        {reduced ? (
          <span className={cn("col-start-1 row-start-1", className)}>
            {activeWord}
          </span>
        ) : (
          <AnimatePresence initial={false} mode="sync">
            <motion.span
              key={activeWord}
              initial={{ opacity: 0, y: "0.42em", filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: "-0.42em", filter: "blur(5px)" }}
              transition={{ duration: 0.44, ease: EASE_OUT_EXPO }}
              className={cn("col-start-1 row-start-1 will-change-transform", className)}
            >
              {activeWord}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}
