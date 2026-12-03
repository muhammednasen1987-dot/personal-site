import {
  ArrowDown,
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
        <div className="grain-layer" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_50%,var(--hero-glow-1),transparent_68%)] opacity-80"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="status-pill text-xs">
            <span className="relative flex size-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-status-dot opacity-45 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-status-dot" />
            </span>
            <span>{copy.badge}</span>
          </span>
          <span className="meta-tag text-xs" dir="ltr">
            Python · FastAPI
          </span>
        </div>

        <div className="relative z-10 my-auto grid gap-6 py-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="space-y-3">
            <p className="font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              <bdi dir="ltr">wa-platform</bdi>
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
              {copy.note}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-border bg-primary-soft px-3 py-1 text-xs font-semibold text-accent-text">
                <ShieldCheck className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.policy}</span>
              </span>
            </div>
          </div>

          <div
            dir="ltr"
            className="relative rounded-xl border border-border/90 bg-card/90 p-4 shadow-sm backdrop-blur-xs sm:p-5"
          >
            <div
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
              aria-hidden="true"
            />
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-2.5 gap-y-2 sm:gap-x-3">
              <div className="rounded-lg border border-primary-border bg-primary-soft/85 p-3 shadow-xs sm:p-3.5">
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

              <div className="flex items-center gap-0.5 text-primary" aria-hidden="true">
                <span className="h-px w-2 bg-primary/55 sm:w-3" />
                <ArrowRight className="size-4 shrink-0" />
              </div>

              <div className="rounded-lg border border-border-strong bg-surface-2/90 p-3 shadow-xs sm:p-3.5">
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

              {/* Vertical flow indicators */}
              <div className="flex justify-center" aria-hidden="true">
                <span className="h-4 border-s border-dashed border-border-strong/90" />
              </div>
              <div aria-hidden="true" />
              <div className="flex flex-col items-center text-primary/80" aria-hidden="true">
                <ArrowDown className="size-3.5" />
              </div>

              <div className="rounded-lg border border-border bg-surface-2/75 p-3 sm:p-3.5">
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

              <div className="flex items-center justify-center" aria-hidden="true">
                <span className="h-px w-5 border-t border-dashed border-border-strong" />
              </div>

              <div className="rounded-lg border border-secondary-accent-border bg-secondary-accent-soft/90 p-3 shadow-xs sm:p-3.5">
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
        "hero-surface relative flex h-full w-full flex-col justify-between gap-1.5 overflow-hidden bg-background p-2.5 select-none sm:gap-2.5 sm:p-3.5",
        className
      )}
    >
      <div className="grain-layer" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,var(--hero-glow-1),transparent_70%)] opacity-75 transition-opacity duration-500 group-hover/card:opacity-100"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent transition-opacity duration-500 group-hover/card:via-primary"
        aria-hidden="true"
      />

      {/* Compact single-row header */}
      <div
        className="relative z-10 flex items-center justify-between gap-2"
        dir="ltr"
      >
        <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-status-border bg-status-bg/95 px-2.5 py-0.5 font-mono text-[0.66rem] font-semibold text-status-text">
          <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-status-dot opacity-50 motion-safe:animate-ping" />
            <span className="relative inline-flex size-1.5 rounded-full bg-status-dot" />
          </span>
          <span className="truncate">wa-platform</span>
        </span>
        <span className="shrink-0 rounded-full border border-secondary-accent-border bg-secondary-accent-soft/95 px-2.5 py-0.5 font-mono text-[0.64rem] font-medium text-secondary-accent-text">
          Python · FastAPI
        </span>
      </div>

      {/* Compact 2x2 architectural topology guaranteed to fit inside 16:10 */}
      <div
        dir="ltr"
        className="relative z-10 my-auto rounded-xl border border-border/90 bg-card/92 p-2 shadow-xs backdrop-blur-xs transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] group-hover/card:border-border-strong group-hover/card:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100 sm:p-2.5"
      >
        <div
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent"
          aria-hidden="true"
        />
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-1.5 gap-y-1 sm:gap-x-2 sm:gap-y-1.5">
          <div className="min-w-0 rounded-lg border border-primary-border bg-primary-soft/85 px-2 py-1.5 transition-colors duration-300 group-hover/card:border-primary/70 sm:px-2.5 sm:py-2">
            <div className="flex items-center gap-1 text-accent-text">
              <MessageSquare className="size-3 shrink-0" aria-hidden="true" />
              <span className="truncate font-mono text-[0.61rem] font-semibold uppercase tracking-wide">
                Webhook
              </span>
            </div>
            <p className="mt-0.5 truncate text-[0.66rem] font-medium leading-tight text-foreground sm:text-[0.7rem]">
              {copy.intake}
            </p>
          </div>

          <div
            className="flex items-center text-primary transition-transform duration-300 group-hover/card:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/card:translate-x-0"
            aria-hidden="true"
          >
            <ArrowRight className="size-3 shrink-0" />
          </div>

          <div className="min-w-0 rounded-lg border border-border-strong bg-surface-2/90 px-2 py-1.5 sm:px-2.5 sm:py-2">
            <div className="flex items-center gap-1 text-foreground">
              <Layers
                className="size-3 shrink-0 text-accent-text"
                aria-hidden="true"
              />
              <span className="truncate font-mono text-[0.61rem] font-semibold uppercase tracking-wide">
                Sessions
              </span>
            </div>
            <p className="mt-0.5 truncate text-[0.66rem] font-medium leading-tight text-muted-foreground sm:text-[0.7rem]">
              {copy.sessions}
            </p>
          </div>

          {/* Subtle inter-row architectural connectors */}
          <div className="flex justify-center" aria-hidden="true">
            <span className="h-2.5 border-s border-dashed border-border-strong/85 sm:h-3" />
          </div>
          <div aria-hidden="true" />
          <div
            className="flex justify-center text-primary/80 transition-transform duration-300 group-hover/card:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/card:translate-y-0"
            aria-hidden="true"
          >
            <ArrowDown className="size-2.5 sm:size-3" />
          </div>

          <div className="min-w-0 rounded-lg border border-border bg-surface-2/75 px-2 py-1.5 sm:px-2.5 sm:py-2">
            <div className="flex items-center gap-1 text-foreground">
              <Terminal
                className="size-3 shrink-0 text-status-text"
                aria-hidden="true"
              />
              <span className="truncate font-mono text-[0.61rem] font-semibold uppercase tracking-wide">
                Local UI
              </span>
            </div>
            <p className="mt-0.5 truncate text-[0.66rem] font-medium leading-tight text-muted-foreground sm:text-[0.7rem]">
              {copy.admin}
            </p>
          </div>

          <div
            className="h-px w-3 border-t border-dashed border-border-strong"
            aria-hidden="true"
          />

          <div className="min-w-0 rounded-lg border border-secondary-accent-border bg-secondary-accent-soft/90 px-2 py-1.5 transition-colors duration-300 group-hover/card:border-secondary-accent/70 sm:px-2.5 sm:py-2">
            <div className="flex items-center gap-1 text-secondary-accent-text">
              <Bot className="size-3 shrink-0" aria-hidden="true" />
              <span className="truncate font-mono text-[0.61rem] font-semibold uppercase tracking-wide">
                Adapter
              </span>
            </div>
            <p className="mt-0.5 truncate text-[0.66rem] font-medium leading-tight text-foreground sm:text-[0.7rem]">
              {copy.agents}
            </p>
          </div>
        </div>
      </div>

      {/* Compact single-line footer policy note */}
      <div className="relative z-10 flex items-center gap-1.5 text-[0.66rem] font-medium leading-normal text-muted-foreground sm:text-[0.7rem]">
        <ShieldCheck
          className="size-3 shrink-0 text-accent-text"
          aria-hidden="true"
        />
        <span className="truncate">{copy.policy}</span>
      </div>
    </div>
  );
}
