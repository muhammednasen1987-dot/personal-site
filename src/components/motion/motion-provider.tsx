"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Global Motion configuration wrapper respecting the user's OS reduced-motion
 * preference across all motion primitives.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
