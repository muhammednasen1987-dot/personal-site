import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BrowserFrame({
  label,
  children,
  className,
  viewportClassName,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  viewportClassName?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-xs",
        className
      )}
    >
      <div
        className="flex items-center justify-between gap-3 border-b border-border bg-surface-2 px-3.5 py-2"
        dir="ltr"
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
          <span className="size-2.5 rounded-full bg-border-strong" />
        </div>
        <span className="truncate rounded-md border border-border bg-card px-2.5 py-0.5 font-mono text-[0.7rem] font-medium text-muted-foreground">
          {label}
        </span>
        <span className="w-8 shrink-0" aria-hidden="true" />
      </div>
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-surface-2/40",
          viewportClassName
        )}
      >
        {children}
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
        "mx-auto w-full max-w-[260px] rounded-[28px] border-2 border-border-strong bg-surface-2 p-2.5 shadow-sm sm:max-w-[280px]",
        className
      )}
    >
      <div
        className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-border-strong"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-[20px] border border-border bg-card">
        {children}
      </div>
    </div>
  );
}
