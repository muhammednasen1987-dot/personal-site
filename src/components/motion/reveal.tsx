"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  EASE_OUT_EXPO,
  useIsRtl,
  useMotionReduced,
  useRevealPhase,
} from "./config";

const MOTION_ELEMENTS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
  aside: motion.aside,
  li: motion.li,
  span: motion.span,
  p: motion.p,
} as const;

export type RevealElement = keyof typeof MOTION_ELEMENTS;

export type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Semantic HTML tag to render (default: "div"). */
  as?: RevealElement;
  /** Vertical entrance offset in pixels (default: 16). */
  y?: number;
  /** Horizontal entrance offset in pixels; automatically mirrored in RTL (default: 0). */
  x?: number;
  /** Delay before starting the reveal in seconds (default: 0). */
  delay?: number;
  /** Duration of the reveal transition in seconds (default: 0.56). */
  duration?: number;
  /** Apply subtle blur-out during entrance (default: true). */
  blur?: boolean;
  /** Only reveal once when entering the viewport (default: true). */
  once?: boolean;
  /** Viewport intersection ratio 0..1 required to trigger (default: 0.12). */
  amount?: number;
};

export function Reveal({
  children,
  className,
  as = "div",
  y = 16,
  x = 0,
  delay = 0,
  duration = 0.56,
  blur = true,
  once = true,
  amount = 0.12,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useMotionReduced();
  const isRtl = useIsRtl();
  const phase = useRevealPhase(ref, { once, amount, reduced });

  const MotionTag = MOTION_ELEMENTS[as] as typeof motion.div;
  const effectiveX = isRtl ? -x : x;
  const isHidden = phase === "hidden" && !reduced;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={false}
      animate={
        isHidden
          ? {
              opacity: 0,
              y,
              x: effectiveX,
              filter: blur ? "blur(4px)" : "blur(0px)",
            }
          : {
              opacity: 1,
              y: 0,
              x: 0,
              filter: "blur(0px)",
            }
      }
      transition={
        isHidden || reduced
          ? { duration: 0 }
          : { duration, delay, ease: EASE_OUT_EXPO }
      }
    >
      {children}
    </MotionTag>
  );
}
