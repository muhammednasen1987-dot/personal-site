"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  EASE_OUT_EXPO,
  useIsRtl,
  useMotionReduced,
  useRevealPhase,
} from "./config";

const STAGGER_CONTAINERS = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
  section: motion.section,
  nav: motion.nav,
} as const;

const STAGGER_ITEMS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  span: motion.span,
} as const;

export type StaggerElement = keyof typeof STAGGER_CONTAINERS;
export type StaggerItemElement = keyof typeof STAGGER_ITEMS;

export type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Semantic container element (default: "div"). */
  as?: StaggerElement;
  /** Delay between consecutive StaggerItem children in seconds (default: 0.075). */
  stagger?: number;
  /** Delay before the first child animates in seconds (default: 0). */
  delay?: number;
  /** Only trigger once when entering the viewport (default: true). */
  once?: boolean;
  /** Viewport intersection ratio 0..1 required to trigger (default: 0.1). */
  amount?: number;
  /**
   * Animate immediately on mount (useful for client-mounted overlays like mobile
   * sheets). Do not enable on SSR-rendered above-the-fold page content.
   */
  immediate?: boolean;
};

export function Stagger({
  children,
  className,
  as = "div",
  stagger = 0.075,
  delay = 0,
  once = true,
  amount = 0.1,
  immediate = false,
}: StaggerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useMotionReduced();
  const phase = useRevealPhase(ref, { once, amount, reduced, immediate });

  const MotionContainer = STAGGER_CONTAINERS[as] as typeof motion.div;
  const isHidden = phase === "hidden" && !reduced;

  return (
    <MotionContainer
      ref={ref}
      className={className}
      initial={immediate && !reduced ? "hidden" : false}
      animate={isHidden ? "hidden" : "visible"}
      variants={{
        hidden: {},
        visible: {
          transition: reduced
            ? { duration: 0 }
            : {
                staggerChildren: stagger,
                delayChildren: delay,
              },
        },
      }}
    >
      {children}
    </MotionContainer>
  );
}

export type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  /** Semantic item element (default: "div"). */
  as?: StaggerItemElement;
  /** Vertical entrance offset in pixels (default: 14). */
  y?: number;
  /** Horizontal entrance offset in pixels; automatically mirrored in RTL (default: 0). */
  x?: number;
  /** Duration of the item's reveal in seconds (default: 0.5). */
  duration?: number;
  /** Apply subtle blur-out during entrance (default: true). */
  blur?: boolean;
};

export function StaggerItem({
  children,
  className,
  as = "div",
  y = 14,
  x = 0,
  duration = 0.5,
  blur = true,
}: StaggerItemProps) {
  const reduced = useMotionReduced();
  const isRtl = useIsRtl();
  const MotionItem = STAGGER_ITEMS[as] as typeof motion.div;
  const effectiveX = isRtl ? -x : x;

  return (
    <MotionItem
      className={className}
      variants={{
        hidden: reduced
          ? { opacity: 1, y: 0, x: 0, filter: "blur(0px)" }
          : {
              opacity: 0,
              y,
              x: effectiveX,
              filter: blur ? "blur(4px)" : "blur(0px)",
            },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          filter: "blur(0px)",
          transition: reduced
            ? { duration: 0 }
            : { duration, ease: EASE_OUT_EXPO },
        },
      }}
    >
      {children}
    </MotionItem>
  );
}
