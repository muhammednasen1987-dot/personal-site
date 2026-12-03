"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type MarqueeProps = {
  children: ReactNode;
  className?: string;
  trackClassName?: string;
  /** Full loop duration in seconds (default: 34). */
  duration?: number;
  /** Gap between items in pixels (default: 12). */
  gap?: number;
  /** Pause the marquee on hover or focus-within (default: true). */
  pauseOnHover?: boolean;
  /**
   * Scroll direction: "auto" follows the document dir (RTL/LTR), or force
   * "ltr" / "rtl".
   */
  direction?: "auto" | "ltr" | "rtl";
  /** Reverse travel direction (default: false). */
  reverse?: boolean;
  /** Accessible label describing the ticker group. */
  ariaLabel?: string;
};

/**
 * Infinite GPU-composited horizontal ticker with edge fade mask, pause on
 * hover/focus, RTL direction awareness, aria-hidden duplicated loop content,
 * and automatic static wrapping under prefers-reduced-motion.
 */
export function Marquee({
  children,
  className,
  trackClassName,
  duration = 34,
  gap = 12,
  pauseOnHover = true,
  direction = "auto",
  reverse = false,
  ariaLabel,
}: MarqueeProps) {
  const trackStyle = {
    "--marquee-duration": `${duration}s`,
  } as CSSProperties;

  const groupStyle: CSSProperties = {
    gap: `${gap}px`,
    paddingInlineEnd: `${gap}px`,
  };

  return (
    <div
      role={ariaLabel ? "region" : undefined}
      aria-label={ariaLabel}
      dir={direction === "auto" ? undefined : direction}
      data-direction={direction}
      data-pause-on-hover={pauseOnHover ? "true" : "false"}
      data-reverse={reverse ? "true" : "false"}
      className={cn("marquee-viewport w-full", className)}
    >
      <div
        className={cn("marquee-track", trackClassName)}
        style={trackStyle}
      >
        <div
          className="flex shrink-0 items-center motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-2"
          style={groupStyle}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className="marquee-duplicate flex shrink-0 items-center"
          style={groupStyle}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
