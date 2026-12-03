"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  EASE_OUT_EXPO,
  SPRING_SNAPPY,
  useMotionReduced,
} from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Project, ProjectTag, ProjectTagId } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function WorkGrid({
  projects,
  tags,
  locale,
  copy,
}: {
  projects: readonly Project[];
  tags: readonly ProjectTag[];
  locale: Locale;
  copy: Dictionary;
}) {
  const [selectedTag, setSelectedTag] = useState<ProjectTagId | "all">("all");
  const [hasFiltered, setHasFiltered] = useState(false);
  const reduced = useMotionReduced();

  const tagCounts = useMemo(() => {
    const counts = new Map<ProjectTagId, number>();
    for (const project of projects) {
      for (const tag of project.tags) {
        counts.set(tag.id, (counts.get(tag.id) ?? 0) + 1);
      }
    }
    return counts;
  }, [projects]);

  const visibleProjects = useMemo(
    () =>
      selectedTag === "all"
        ? projects
        : projects.filter((project) =>
            project.tags.some((tag) => tag.id === selectedTag)
          ),
    [projects, selectedTag]
  );

  const handleSelectTag = (nextTag: ProjectTagId | "all") => {
    if (nextTag === selectedTag) return;
    setHasFiltered(true);
    setSelectedTag(nextTag);
  };

  return (
    <div>
      <LayoutGroup id="work-filter-pills">
        <div
          role="group"
          aria-label={copy.work.filterLabel}
          className="motion-enter inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-2xl border border-border/90 bg-surface-2/65 p-1.5 shadow-xs backdrop-blur-xs"
          style={{ "--enter-delay": "90ms", "--enter-y": "10px" } as CSSProperties}
        >
          <FilterPill
            active={selectedTag === "all"}
            count={projects.length}
            reduced={reduced}
            onClick={() => handleSelectTag("all")}
          >
            {copy.work.filterAll}
          </FilterPill>
          {tags.map((tag) => (
            <FilterPill
              key={tag.id}
              active={selectedTag === tag.id}
              count={tagCounts.get(tag.id) ?? 0}
              reduced={reduced}
              onClick={() => handleSelectTag(tag.id)}
            >
              {tag.label[locale]}
            </FilterPill>
          ))}
        </div>
      </LayoutGroup>

      <LayoutGroup id="work-cards-grid">
        <motion.div
          layout={!reduced}
          transition={
            reduced ? { duration: 0 } : { duration: 0.42, ease: EASE_OUT_EXPO }
          }
          className="mt-8 grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, index) => {
              const isFeaturedLayout =
                visibleProjects.length === 1 ||
                (selectedTag === "all" &&
                  index === 0 &&
                  visibleProjects.length >= 3);

              const enterStyle = !hasFiltered
                ? ({
                    "--enter-delay": `${130 + index * 85}ms`,
                    "--enter-y": "18px",
                  } as CSSProperties)
                : undefined;

              return (
                <motion.div
                  key={project.slug}
                  layout={reduced ? false : "position"}
                  initial={
                    reduced || !hasFiltered
                      ? false
                      : { opacity: 0, y: 14, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, scale: 0.97 }
                  }
                  transition={
                    reduced
                      ? { duration: 0 }
                      : {
                          opacity: { duration: 0.28, ease: EASE_OUT_EXPO },
                          y: { duration: 0.36, ease: EASE_OUT_EXPO },
                          scale: { duration: 0.32, ease: EASE_OUT_EXPO },
                          layout: { duration: 0.42, ease: EASE_OUT_EXPO },
                        }
                  }
                  className={cn(
                    "min-w-0",
                    isFeaturedLayout && "md:col-span-2",
                    !hasFiltered && "motion-enter"
                  )}
                  style={enterStyle}
                >
                  <ProjectCard
                    project={project}
                    locale={locale}
                    copy={copy}
                    variant={isFeaturedLayout ? "featured" : "default"}
                    indexLabel={String(project.order).padStart(2, "0")}
                    priority={index === 0}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </div>
  );
}

function FilterPill({
  active,
  count,
  reduced,
  onClick,
  children,
}: {
  active: boolean;
  count: number;
  reduced: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "relative inline-flex min-h-9 cursor-pointer items-center rounded-[11px] px-3.5 py-1.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "text-primary-foreground"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {active && (
        <motion.span
          layoutId="work-filter-active-indicator"
          transition={reduced ? { duration: 0 } : SPRING_SNAPPY}
          aria-hidden="true"
          className="absolute inset-0 rounded-[11px] border border-primary bg-primary shadow-[0_4px_14px_-4px_var(--focus-ring-halo)]"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        <span>{children}</span>
        <span
          dir="ltr"
          className={cn(
            "inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[0.68rem] font-semibold leading-none transition-colors",
            active
              ? "bg-primary-foreground/20 text-primary-foreground"
              : "border border-border/75 bg-card text-muted-foreground"
          )}
        >
          {count}
        </span>
      </span>
    </button>
  );
}
