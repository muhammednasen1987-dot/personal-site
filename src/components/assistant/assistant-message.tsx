"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Info, Mail, Terminal } from "lucide-react";
import { EASE_OUT_EXPO, useMotionReduced } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { getProjectBySlug, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { ASSISTANT_MAX_PROJECTS, type AssistantChatMessage } from "./types";

type AssistantCopy = Dictionary["assistant"];

export function AssistantMessage({
  message,
  locale,
  copy,
  onNavigate,
  onContactHandoff,
}: {
  message: AssistantChatMessage;
  locale: Locale;
  copy: AssistantCopy;
  onNavigate: () => void;
  onContactHandoff: (recommendedSlugs?: readonly string[]) => void;
}) {
  const reduced = useMotionReduced();
  const isUser = message.role === "user";
  const isNonOk = !isUser && Boolean(message.status && message.status !== "ok");

  const resolvedProjects = !isUser && message.projects
    ? message.projects
        .map((slug) => getProjectBySlug(slug))
        .filter((project): project is Project => Boolean(project))
        .slice(0, ASSISTANT_MAX_PROJECTS)
    : [];

  const showContactAction = !isUser && (Boolean(message.suggestContact) || isNonOk);

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduced ? { duration: 0 } : { duration: 0.24, ease: EASE_OUT_EXPO }
      }
      className={cn(
        "flex flex-col gap-2",
        isUser ? "items-end" : "items-start"
      )}
    >
      {isUser ? (
        <div className="max-w-[85%] rounded-[12px] rounded-ee-[4px] bg-primary px-3.5 py-2.5 text-[0.9rem] leading-relaxed text-primary-foreground shadow-xs">
          <p className="whitespace-pre-wrap break-words">
            <span className="sr-only">{copy.youLabel}: </span>
            {message.content}
          </p>
        </div>
      ) : (
        <div className="w-full max-w-[95%] space-y-2.5">
          {/* Assistant reply bubble */}
          <div
            className={cn(
              "rounded-[12px] px-3.5 py-3 text-[0.9rem] leading-relaxed",
              isNonOk
                ? "border border-border bg-surface-2/85 text-muted-foreground"
                : "rounded-es-[4px] border border-border bg-card text-foreground shadow-xs"
            )}
          >
            {isNonOk ? (
              <div className="flex items-start gap-2.5">
                <Info
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <p className="whitespace-pre-wrap break-words text-[0.87rem]">
                  {message.content}
                </p>
              </div>
            ) : (
              <p className="whitespace-pre-wrap break-words">
                {message.content}
              </p>
            )}
          </div>

          {/* Compact project cards */}
          {resolvedProjects.length > 0 ? (
            <div className="space-y-1.5">
              <p
                className={cn(
                  "px-0.5 text-[0.72rem] font-medium text-muted-foreground",
                  locale !== "ar" && "font-mono tracking-wide uppercase"
                )}
              >
                {copy.relatedProjects}
              </p>
              <div className="space-y-2">
                {resolvedProjects.map((project) => (
                  <CompactProjectCard
                    key={project.slug}
                    project={project}
                    locale={locale}
                    viewLabel={copy.viewProject}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            </div>
          ) : null}

          {/* Contact handoff action */}
          {showContactAction ? (
            <div className="space-y-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => onContactHandoff(message.projects)}
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "min-h-10 w-full justify-between rounded-[10px] px-3.5 text-[0.86rem]"
                )}
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{copy.continueContact}</span>
                </span>
                <ArrowRight
                  className="size-3.5 shrink-0 rtl:rotate-180"
                  aria-hidden="true"
                />
              </button>
              <p className="px-0.5 text-[0.73rem] leading-snug text-muted-foreground">
                {copy.continueContactHint}
              </p>
            </div>
          ) : null}
        </div>
      )}
    </motion.div>
  );
}

function CompactProjectCard({
  project,
  locale,
  viewLabel,
  onNavigate,
}: {
  project: Project;
  locale: Locale;
  viewLabel: string;
  onNavigate: () => void;
}) {
  const href = localePath(locale, `/work/${project.slug}`);
  const isMonoTitle = project.slug === "wa-platform";
  const title = project.title[locale];

  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-label={`${title} — ${viewLabel}`}
      className="group/proj flex items-center gap-3 rounded-[12px] border border-border bg-card p-2 text-start shadow-xs transition-[border-color,background-color,box-shadow,transform] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-px hover:border-primary-border hover:bg-surface-2/45 hover:shadow-[var(--shadow-card)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative h-[52px] w-[78px] shrink-0 overflow-hidden rounded-[8px] border border-border/80 bg-surface-2">
        {project.images.cover ? (
          <Image
            src={project.images.cover.src}
            alt=""
            fill
            sizes="78px"
            className="object-cover object-top"
          />
        ) : (
          <CompactWaPlatformThumb />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "truncate text-[0.86rem] font-semibold leading-snug text-foreground transition-colors duration-200 group-hover/proj:text-accent-text",
            isMonoTitle ? "font-mono tracking-tight" : "font-heading"
          )}
        >
          {isMonoTitle ? <bdi dir="ltr">{title}</bdi> : title}
        </p>
        <p className="mt-0.5 line-clamp-1 text-[0.76rem] leading-snug text-muted-foreground">
          {project.summary[locale]}
        </p>
      </div>

      <ArrowUpRight
        className="size-3.5 shrink-0 text-muted-foreground transition-colors duration-200 group-hover/proj:text-accent-text rtl:-scale-x-100"
        aria-hidden="true"
      />
    </Link>
  );
}

function CompactWaPlatformThumb() {
  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className="hero-surface relative flex h-full w-full flex-col items-center justify-center gap-1 bg-background px-1.5 text-center select-none"
    >
      <span className="inline-flex items-center gap-1 rounded-full border border-status-border bg-status-bg px-1.5 py-0.5 font-mono text-[0.55rem] font-semibold leading-none text-status-text">
        <span className="size-1 rounded-full bg-status-dot" />
        <span>wa</span>
      </span>
      <span className="inline-flex items-center gap-0.5 font-mono text-[0.55rem] font-medium leading-none text-accent-text">
        <Terminal className="size-2.5" />
        <span>local</span>
      </span>
    </div>
  );
}
