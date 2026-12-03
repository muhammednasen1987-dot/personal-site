"use client";

import { useState } from "react";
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

  const visibleProjects =
    selectedTag === "all"
      ? projects
      : projects.filter((project) =>
          project.tags.some((tag) => tag.id === selectedTag)
        );

  return (
    <div className="mt-8">
      <div
        role="group"
        aria-label={copy.work.filterLabel}
        className="flex flex-wrap items-center gap-2"
      >
        <FilterPill
          active={selectedTag === "all"}
          onClick={() => setSelectedTag("all")}
        >
          {copy.work.filterAll}
        </FilterPill>
        {tags.map((tag) => (
          <FilterPill
            key={tag.id}
            active={selectedTag === tag.id}
            onClick={() => setSelectedTag(tag.id)}
          >
            {tag.label[locale]}
          </FilterPill>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            locale={locale}
            copy={copy}
          />
        ))}
      </div>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-9 cursor-pointer items-center rounded-[10px] border px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-xs"
          : "border-border bg-card text-muted-foreground hover:border-border-strong hover:bg-surface-2 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
