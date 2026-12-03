import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <span
      className={cn("brand-mark size-[34px] shrink-0", className)}
      aria-hidden="true"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-[53%]"
      >
        <path d="M4 19V5l6.5 8L17 5v14" />
        <path d="M20 15.5v3.5" />
      </svg>
    </span>
  );
}
