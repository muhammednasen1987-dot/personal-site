"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { SPRING_SNAPPY, useMotionReduced } from "@/components/motion";
import { cn } from "@/lib/utils";

export type TocSectionItem = {
  id: string;
  num: string;
  label: string;
};

export function StickyToc({
  label,
  items,
}: {
  label: string;
  items: readonly TocSectionItem[];
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const reduced = useMotionReduced();

  useEffect(() => {
    if (items.length === 0) return;

    let rafId = 0;

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom < 64) {
        setActiveId(items[items.length - 1].id);
        return;
      }

      const threshold = 160;
      let current = items[0].id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActive();
      });
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  if (items.length < 2) return null;

  return (
    <aside
      aria-label={label}
      className="hidden xl:block xl:sticky xl:top-24 xl:self-start"
    >
      <div className="rounded-xl border border-border/80 bg-card/75 p-4 shadow-2xs backdrop-blur-xs">
        <p className="font-mono text-[0.72rem] font-semibold tracking-wider uppercase text-muted-foreground">
          {label}
        </p>

        <nav className="mt-3.5" aria-label={label}>
          <ol className="relative space-y-1 border-s border-border">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="case-study-toc-indicator"
                      aria-hidden="true"
                      transition={reduced ? { duration: 0 } : SPRING_SNAPPY}
                      className="absolute inset-y-1 -start-px w-[2px] rounded-full bg-primary"
                    />
                  )}
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "group flex items-baseline gap-2.5 rounded-e-lg py-1.5 ps-3.5 pe-2 text-[0.83rem] leading-snug transition-colors",
                      isActive
                        ? "bg-primary-soft/55 font-semibold text-accent-text"
                        : "font-medium text-muted-foreground hover:bg-surface-2/70 hover:text-foreground"
                    )}
                  >
                    <span
                      dir="ltr"
                      className={cn(
                        "shrink-0 font-mono text-[0.7rem] tabular-nums transition-colors",
                        isActive
                          ? "text-accent-text"
                          : "text-muted-foreground/70 group-hover:text-foreground"
                      )}
                    >
                      {item.num}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </aside>
  );
}
