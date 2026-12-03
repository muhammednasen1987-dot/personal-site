"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

export type ScrollProgressProps = {
  className?: string;
};

/**
 * Hairline scroll progress indicator fixed to the top viewport edge.
 * Direction-aware (grows from right in RTL, left in LTR) and automatically
 * hidden when `prefers-reduced-motion: reduce` is enabled.
 */
export function ScrollProgress({ className }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        backgroundImage:
          "linear-gradient(90deg, var(--primary) 0%, var(--accent-text) 55%, var(--secondary-accent) 100%)",
      }}
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left will-change-transform rtl:origin-right motion-reduce:hidden",
        className
      )}
    />
  );
}
