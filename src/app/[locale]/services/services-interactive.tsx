"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import {
  EASE_OUT_EXPO,
  useMotionReduced,
  useRevealPhase,
} from "@/components/motion";
import { cn } from "@/lib/utils";

export function DeliverableChecklist({
  items,
  accent = "primary",
}: {
  items: readonly string[];
  accent?: "primary" | "secondary";
}) {
  const ref = useRef<HTMLUListElement | null>(null);
  const reduced = useMotionReduced();
  const phase = useRevealPhase(ref, { once: true, amount: 0.18, reduced });
  const isHidden = phase === "hidden" && !reduced;

  return (
    <ul
      ref={ref}
      className="mt-3.5 space-y-2.5 text-[0.92rem] leading-relaxed text-muted-foreground"
    >
      {items.map((deliverable, idx) => (
        <li
          key={deliverable}
          className="group/item flex items-start gap-3 transition-colors duration-200 hover:text-foreground"
        >
          <span
            aria-hidden="true"
            className={cn(
              "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-200",
              accent === "secondary"
                ? "border-secondary-accent-border bg-secondary-accent-soft text-secondary-accent-text"
                : "border-primary-border bg-primary-soft text-accent-text"
            )}
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="size-3"
              aria-hidden="true"
            >
              <motion.path
                d="M3.25 8.5L6.5 11.75L12.75 4.75"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={
                  isHidden
                    ? { pathLength: 0, opacity: 0.15 }
                    : { pathLength: 1, opacity: 1 }
                }
                transition={
                  isHidden || reduced
                    ? { duration: 0 }
                    : {
                        duration: 0.45,
                        delay: 0.08 + idx * 0.075,
                        ease: EASE_OUT_EXPO,
                      }
                }
              />
            </svg>
          </span>
          <span className="leading-relaxed">{deliverable}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServicesFaq({
  items,
}: {
  items: readonly { readonly q: string; readonly a: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useMotionReduced();
  const baseId = useId();

  return (
    <div className="space-y-3">
      {items.map((entry, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${baseId}-faq-trigger-${idx}`;
        const panelId = `${baseId}-faq-panel-${idx}`;
        const num = String(idx + 1).padStart(2, "0");

        return (
          <div
            key={entry.q}
            className={cn(
              "surface-card relative overflow-hidden transition-[border-color,box-shadow,background-color] duration-250",
              isOpen
                ? "border-primary-border bg-card shadow-[var(--shadow-card)]"
                : "hover:border-border-strong"
            )}
          >
            {/* Active start-edge accent rail */}
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-y-0 start-0 w-[3px] bg-gradient-to-b from-primary via-accent-text to-secondary-accent transition-opacity duration-250",
                isOpen ? "opacity-100" : "opacity-0"
              )}
            />

            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 text-start outline-none transition-colors sm:px-6 sm:py-5"
              >
                <span className="flex min-w-0 items-baseline gap-3.5">
                  <span
                    dir="ltr"
                    className={cn(
                      "shrink-0 font-mono text-xs font-semibold transition-colors duration-200",
                      isOpen
                        ? "text-accent-text"
                        : "text-muted-foreground/75 group-hover:text-accent-text"
                    )}
                  >
                    {num}
                  </span>
                  <span
                    className={cn(
                      "font-heading text-[1.02rem] font-semibold leading-snug transition-colors duration-200 sm:text-[1.06rem]",
                      isOpen
                        ? "text-foreground"
                        : "text-foreground/90 group-hover:text-foreground"
                    )}
                  >
                    {entry.q}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200",
                    isOpen
                      ? "border-primary-border bg-primary-soft text-accent-text"
                      : "border-border bg-surface-2/70 text-muted-foreground group-hover:border-border-strong group-hover:text-foreground"
                  )}
                >
                  <motion.span
                    className="inline-flex items-center justify-center"
                    initial={false}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { duration: 0.26, ease: EASE_OUT_EXPO }
                    }
                  >
                    <Plus className="size-4" />
                  </motion.span>
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={
                    reduced ? { opacity: 1 } : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 0.32, ease: EASE_OUT_EXPO }
                  }
                  className="overflow-hidden"
                >
                  <div className="border-t border-border/65 px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                    <p className="ps-0 text-[0.94rem] leading-relaxed text-muted-foreground sm:ps-8">
                      {entry.a}
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
