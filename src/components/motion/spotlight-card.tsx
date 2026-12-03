"use client";

import {
  useCallback,
  useRef,
  type ComponentPropsWithoutRef,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { useFinePointer, useMotionReduced } from "./config";

export type SpotlightElement = "div" | "article" | "li" | "section";

export type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  /** Semantic element to render (default: "div"). */
  as?: SpotlightElement;
  /** Disable pointer spotlight tracking (default: false). */
  disabled?: boolean;
} & Omit<ComponentPropsWithoutRef<"div">, "children" | "className">;

/**
 * Interactive card surface with a cursor-following radial glow on both the
 * background and hairline border, driven purely by CSS variables and theme
 * tokens (--spotlight-glow, --spotlight-border-glow).
 */
export function SpotlightCard({
  children,
  className,
  as = "div",
  disabled = false,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const finePointer = useFinePointer();
  const reduced = useMotionReduced();
  const active = !disabled && finePointer && !reduced;

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(event);
      if (!active || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      ref.current.style.setProperty(
        "--spotlight-x",
        `${event.clientX - rect.left}px`
      );
      ref.current.style.setProperty(
        "--spotlight-y",
        `${event.clientY - rect.top}px`
      );
      ref.current.style.setProperty("--spotlight-opacity", "1");
    },
    [active, onPointerMove]
  );

  const handlePointerEnter = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      onPointerEnter?.(event);
      if (!active || !ref.current) return;
      ref.current.style.setProperty("--spotlight-opacity", "1");
    },
    [active, onPointerEnter]
  );

  const handlePointerLeave = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(event);
      if (!ref.current) return;
      ref.current.style.setProperty("--spotlight-opacity", "0");
    },
    [onPointerLeave]
  );

  const Tag = as as "div";

  return (
    <Tag
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={cn("surface-card spotlight-card overflow-hidden", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
