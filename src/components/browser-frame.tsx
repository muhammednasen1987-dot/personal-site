import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BrowserFrame({
  label,
  children,
  className,
  viewportClassName,
  live = false,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  viewportClassName?: string;
  live?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/90 bg-card shadow-xs ring-1 ring-inset ring-foreground/[0.03] transition-[border-color,box-shadow] duration-300",
        className
      )}
    >
      <div
        className="relative flex items-center justify-between gap-3 border-b border-border/80 bg-surface-2/85 px-3.5 py-2"
        dir="ltr"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/[0.08] to-transparent"
          aria-hidden="true"
        />
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border-strong/90 transition-colors duration-300 group-hover/card:bg-primary/70" />
          <span className="size-2.5 rounded-full bg-border-strong/75 transition-colors duration-300 group-hover/card:bg-secondary-accent/65" />
          <span className="size-2.5 rounded-full bg-border-strong/60 transition-colors duration-300 group-hover/card:bg-status-dot/70" />
        </div>
        <span className="inline-flex min-w-0 max-w-[70%] items-center gap-1.5 truncate rounded-md border border-border/85 bg-card/95 px-2.5 py-0.5 font-mono text-[0.7rem] font-medium tracking-tight text-muted-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-300 group-hover/card:border-border-strong group-hover/card:text-foreground">
          {live ? (
            <span
              className="size-1.5 shrink-0 rounded-full bg-status-dot"
              aria-hidden="true"
            />
          ) : (
            <span
              className="size-1.5 shrink-0 rounded-full bg-primary/65"
              aria-hidden="true"
            />
          )}
          <span className="truncate">{label}</span>
        </span>
        <span className="w-8 shrink-0" aria-hidden="true" />
      </div>
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-surface-2/45",
          viewportClassName
        )}
      >
        {children}
        <div
          className="pointer-events-none absolute inset-0 z-10 ring-1 ring-inset ring-foreground/[0.05] dark:ring-background/35"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[260px] rounded-[28px] border-2 border-border-strong bg-surface-2 p-2.5 shadow-sm ring-1 ring-inset ring-foreground/[0.04] sm:max-w-[280px]",
        className
      )}
    >
      <div
        className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-border-strong/90"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-[20px] border border-border bg-card shadow-inner">
        {children}
      </div>
    </div>
  );
}
