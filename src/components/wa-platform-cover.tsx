import {
  ArrowRight,
  Bot,
  Layers,
  MessageSquare,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type WaCoverCopy = Dictionary["work"]["waCover"];

export function WaPlatformCover({
  copy,
  alt,
  variant = "card",
  className,
}: {
  copy: WaCoverCopy;
  alt: string;
  variant?: "card" | "hero";
  className?: string;
}) {
  if (variant === "hero") {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "hero-surface relative flex h-full w-full flex-col justify-between overflow-hidden bg-background p-5 select-none sm:p-8 lg:p-10",
          className
        )}
      >
        <div
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
          aria-hidden="true"
        />

        <div className="relative flex flex-wrap items-center justify-between gap-2">
          <span className="status-pill text-xs">
            <span className="status-dot" aria-hidden="true" />
            <span>{copy.badge}</span>
          </span>
          <span className="meta-tag text-xs" dir="ltr">
            Python · FastAPI
          </span>
        </div>

        <div className="relative my-auto grid gap-6 py-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-3">
            <p className="font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              <bdi dir="ltr">wa-platform</bdi>
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
              {copy.note}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-primary-border bg-primary-soft px-2.5 py-1 text-xs font-semibold text-accent-text">
                <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.policy}</span>
              </span>
            </div>
          </div>

          <div
            dir="ltr"
            className="rounded-xl border border-border bg-card/90 p-4 shadow-xs backdrop-blur-xs sm:p-5"
          >
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 sm:gap-3">
              <div className="rounded-lg border border-primary-border bg-primary-soft/80 p-3 sm:p-3.5">
                <div className="flex items-center gap-1.5 text-accent-text">
                  <MessageSquare className="size-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wide">
                    Webhook
                  </span>
                </div>
                <p className="mt-1 truncate text-xs font-medium text-foreground sm:text-sm">
                  {copy.intake}
                </p>
              </div>

              <ArrowRight className="size-4 text-primary" aria-hidden="true" />

              <div className="rounded-lg border border-border-strong bg-surface-2/85 p-3 sm:p-3.5">
                <div className="flex items-center gap-1.5 text-foreground">
                  <Layers
                    className="size-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wide">
                    Sessions
                  </span>
                </div>
                <p className="mt-1 truncate text-xs font-medium text-muted-foreground sm:text-sm">
                  {copy.sessions}
                </p>
              </div>

              <div className="rounded-lg border border-border bg-surface-2/70 p-3 sm:p-3.5">
                <div className="flex items-center gap-1.5 text-foreground">
                  <Terminal
                    className="size-4 shrink-0 text-status-text"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wide">
                    Local UI
                  </span>
                </div>
                <p className="mt-1 truncate text-xs font-medium text-muted-foreground sm:text-sm">
                  {copy.admin}
                </p>
              </div>

              <div className="h-px w-4 bg-border-strong" aria-hidden="true" />

              <div className="rounded-lg border border-secondary-accent-border bg-secondary-accent-soft/90 p-3 sm:p-3.5">
                <div className="flex items-center gap-1.5 text-secondary-accent-text">
                  <Bot className="size-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wide">
                    Adapter
                  </span>
                </div>
                <p className="mt-1 truncate text-xs font-medium text-foreground sm:text-sm">
                  {copy.agents}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "hero-surface relative flex h-full w-full flex-col justify-between gap-2 overflow-hidden bg-background p-3 select-none",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
        aria-hidden="true"
      />

      {/* Compact single-row header */}
      <div className="relative flex items-center justify-between gap-2" dir="ltr">
        <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-status-border bg-status-bg px-2 py-0.5 font-mono text-[0.66rem] font-semibold text-status-text">
          <span className="size-1.5 shrink-0 rounded-full bg-status-dot" aria-hidden="true" />
          <span className="truncate">wa-platform</span>
        </span>
        <span className="shrink-0 rounded-md border border-secondary-accent-border bg-secondary-accent-soft px-2 py-0.5 font-mono text-[0.64rem] font-medium text-secondary-accent-text">
          Python · FastAPI
        </span>
      </div>

      {/* Compact 2x2 architectural diagram guaranteed to fit inside 16:10 */}
      <div
        dir="ltr"
        className="relative my-auto rounded-lg border border-border bg-card/92 p-2 shadow-xs"
      >
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5">
          <div className="min-w-0 rounded-md border border-primary-border bg-primary-soft/80 px-2 py-1.5">
            <div className="flex items-center gap-1 text-accent-text">
              <MessageSquare className="size-3 shrink-0" aria-hidden="true" />
              <span className="truncate font-mono text-[0.62rem] font-semibold uppercase">
                Webhook
              </span>
            </div>
            <p className="mt-0.5 truncate text-[0.66rem] font-medium leading-tight text-foreground">
              {copy.intake}
            </p>
          </div>

          <ArrowRight className="size-3 shrink-0 text-primary" aria-hidden="true" />

          <div className="min-w-0 rounded-md border border-border-strong bg-surface-2/85 px-2 py-1.5">
            <div className="flex items-center gap-1 text-foreground">
              <Layers className="size-3 shrink-0 text-accent-text" aria-hidden="true" />
              <span className="truncate font-mono text-[0.62rem] font-semibold uppercase">
                Sessions
              </span>
            </div>
            <p className="mt-0.5 truncate text-[0.66rem] font-medium leading-tight text-muted-foreground">
              {copy.sessions}
            </p>
          </div>

          <div className="min-w-0 rounded-md border border-border bg-surface-2/70 px-2 py-1.5">
            <div className="flex items-center gap-1 text-foreground">
              <Terminal className="size-3 shrink-0 text-status-text" aria-hidden="true" />
              <span className="truncate font-mono text-[0.62rem] font-semibold uppercase">
                Local UI
              </span>
            </div>
            <p className="mt-0.5 truncate text-[0.66rem] font-medium leading-tight text-muted-foreground">
              {copy.admin}
            </p>
          </div>

          <div className="h-px w-3 bg-border-strong" aria-hidden="true" />

          <div className="min-w-0 rounded-md border border-secondary-accent-border bg-secondary-accent-soft/90 px-2 py-1.5">
            <div className="flex items-center gap-1 text-secondary-accent-text">
              <Bot className="size-3 shrink-0" aria-hidden="true" />
              <span className="truncate font-mono text-[0.62rem] font-semibold uppercase">
                Adapter
              </span>
            </div>
            <p className="mt-0.5 truncate text-[0.66rem] font-medium leading-tight text-foreground">
              {copy.agents}
            </p>
          </div>
        </div>
      </div>

      {/* Compact single-line footer policy note */}
      <div className="relative flex items-center gap-1.5 text-[0.66rem] font-medium leading-normal text-muted-foreground">
        <ShieldCheck className="size-3 shrink-0 text-accent-text" aria-hidden="true" />
        <span className="truncate">{copy.policy}</span>
      </div>
    </div>
  );
}
