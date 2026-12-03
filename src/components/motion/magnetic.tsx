"use client";

import { useCallback, useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { SPRING_SNAPPY, useFinePointer, useMotionReduced } from "./config";

export type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** Fraction of pointer offset from center to follow (default: 0.2). */
  strength?: number;
  /** Maximum translation in pixels along each axis (default: 7). */
  maxOffset?: number;
  /** Optional subtle 3D hover tilt in degrees (default: 0). */
  tilt?: number;
  /** Disable magnetic interaction (default: false). */
  disabled?: boolean;
};

function clamp(value: number, limit: number): number {
  return Math.max(-limit, Math.min(limit, value));
}

/**
 * Subtle magnetic cursor pull (and optional hover tilt) for primary CTAs and
 * featured interactive controls. Active only on desktop fine-pointer devices
 * when reduced motion is not preferred.
 */
export function Magnetic({
  children,
  className,
  strength = 0.2,
  maxOffset = 7,
  tilt = 0,
  disabled = false,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const finePointer = useFinePointer();
  const reduced = useMotionReduced();
  const active = !disabled && finePointer && !reduced;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const x = useSpring(rawX, SPRING_SNAPPY);
  const y = useSpring(rawY, SPRING_SNAPPY);
  const rotateX = useSpring(rawRotateX, SPRING_SNAPPY);
  const rotateY = useSpring(rawRotateY, SPRING_SNAPPY);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!active || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const offsetX = event.clientX - (rect.left + rect.width / 2);
      const offsetY = event.clientY - (rect.top + rect.height / 2);

      rawX.set(clamp(offsetX * strength, maxOffset));
      rawY.set(clamp(offsetY * strength, maxOffset));

      if (tilt > 0 && rect.width > 0 && rect.height > 0) {
        const normX = offsetX / (rect.width / 2);
        const normY = offsetY / (rect.height / 2);
        rawRotateY.set(clamp(normX * tilt, tilt));
        rawRotateX.set(clamp(-normY * tilt, tilt));
      }
    },
    [active, strength, maxOffset, tilt, rawX, rawY, rawRotateX, rawRotateY]
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
  }, [rawX, rawY, rawRotateX, rawRotateY]);

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        active
          ? {
              x,
              y,
              rotateX: tilt > 0 ? rotateX : undefined,
              rotateY: tilt > 0 ? rotateY : undefined,
              transformPerspective: tilt > 0 ? 700 : undefined,
            }
          : undefined
      }
      className={cn("inline-flex max-w-full", className)}
    >
      {children}
    </motion.div>
  );
}
