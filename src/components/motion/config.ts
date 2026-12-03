"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";
import { useReducedMotion } from "motion/react";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_QUINT = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const SPRING_GENTLE = {
  type: "spring" as const,
  stiffness: 220,
  damping: 26,
  mass: 0.9,
};

function subscribeDir(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["dir"],
  });
  return () => observer.disconnect();
}

function getDirSnapshot(): boolean {
  return document.documentElement.dir === "rtl";
}

function getServerDirSnapshot(): boolean {
  return false;
}

/** Reactively reports whether the current document direction is RTL. */
export function useIsRtl(): boolean {
  return useSyncExternalStore(
    subscribeDir,
    getDirSnapshot,
    getServerDirSnapshot
  );
}

function subscribeFinePointer(callback: () => void) {
  const media = window.matchMedia("(hover: hover) and (pointer: fine)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getFinePointerSnapshot(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getServerFinePointerSnapshot(): boolean {
  return false;
}

/** True only on desktop-class devices with a hover-capable fine pointer. */
export function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerFinePointerSnapshot
  );
}

/** Boolean wrapper over Motion's prefers-reduced-motion hook. */
export function useMotionReduced(): boolean {
  return Boolean(useReducedMotion());
}

export type RevealPhase = "ssr" | "hidden" | "visible";

/**
 * SSR-safe scroll-reveal state machine.
 *
 * Content renders fully visible in SSR HTML so no-JS crawlers and initial paint
 * are never permanently hidden. After hydration, elements strictly below the
 * viewport switch to "hidden" offscreen and transition to "visible" once they
 * intersect the viewport.
 */
export function useRevealPhase(
  ref: RefObject<Element | null>,
  {
    once = true,
    amount = 0.12,
    reduced = false,
    immediate = false,
  }: {
    once?: boolean;
    amount?: number;
    reduced?: boolean;
    immediate?: boolean;
  }
): RevealPhase {
  const [phase, setPhase] = useState<RevealPhase>("ssr");

  useEffect(() => {
    if (reduced || immediate) {
      setPhase("visible");
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setPhase("visible");
      return;
    }

    const rect = node.getBoundingClientRect();
    const viewportHeight = window.innerHeight || 900;
    const inOrAboveViewport = rect.top < viewportHeight * 0.94;

    if (inOrAboveViewport) {
      setPhase("visible");
      return;
    }

    setPhase("hidden");

    const clampedAmount = Math.min(Math.max(amount, 0.01), 0.99);
    const maxVisibleNeeded = Math.min(
      rect.height * clampedAmount,
      viewportHeight * 0.15,
      80
    );
    const threshold =
      rect.height > 0
        ? Math.min(clampedAmount, Math.max(0.01, maxVisibleNeeded / rect.height))
        : clampedAmount;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            (once && entry.boundingClientRect.bottom <= viewportHeight * 0.5)
          ) {
            setPhase("visible");
            if (once) {
              observer.disconnect();
              window.removeEventListener("scroll", onScroll);
            }
          } else if (!once && entry.boundingClientRect.top > viewportHeight) {
            setPhase("hidden");
          }
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    const onScroll = () => {
      if (!once) return;
      const currentRect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (currentRect.top < vh - 24) {
        setPhase("visible");
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(node);
    if (once) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref, once, amount, reduced, immediate]);

  return reduced ? "visible" : phase;
}
