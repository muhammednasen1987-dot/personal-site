"use client";

import { Marquee, Stagger, StaggerItem } from "@/components/motion";

export function TechStackBand({
  items,
  ariaLabel,
}: {
  items: readonly string[];
  ariaLabel: string;
}) {
  // Repeat sequence cleanly inside the decorative marquee half-track so
  // projects with 4-5 items still fill wide desktop viewports seamlessly.
  const repeatCount = items.length <= 5 ? 3 : 2;
  const marqueeTokens = Array.from({ length: repeatCount }, (_, cycle) =>
    items.map((tech, idx) => ({
      key: `${cycle}-${idx}-${tech}`,
      label: tech,
    }))
  ).flat();

  return (
    <div className="surface-card relative mt-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/65 to-transparent"
      />

      {/* Accessible interactive chip list */}
      <div className="p-5 sm:p-7">
        <Stagger
          as="ul"
          stagger={0.055}
          amount={0.15}
          className="flex flex-wrap items-center gap-2.5 sm:gap-3"
        >
          {items.map((tech, idx) => (
            <StaggerItem key={tech} as="li" y={10}>
              <span
                dir="ltr"
                className="group inline-flex items-center gap-2.5 rounded-[10px] border border-primary-border/80 bg-primary-soft/80 px-3.5 py-2 font-mono text-[0.86rem] font-medium text-accent-text shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary-soft hover:shadow-sm motion-reduce:hover:translate-y-0"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-primary transition-transform duration-200 group-hover:scale-125"
                />
                <span>{tech}</span>
                <span
                  aria-hidden="true"
                  className="text-[0.68rem] font-normal text-muted-foreground/80"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* Decorative ambient ticker ribbon (hidden for screen readers & reduced motion) */}
      <div
        aria-hidden="true"
        className="border-t border-border/75 bg-surface-2/45 py-2.5 motion-reduce:hidden"
      >
        <Marquee
          duration={Math.max(22, items.length * 6)}
          gap={20}
          pauseOnHover
          ariaLabel={ariaLabel}
        >
          {marqueeTokens.map((token) => (
            <span
              key={token.key}
              dir="ltr"
              className="inline-flex items-center gap-5 font-mono text-[0.74rem] font-medium tracking-wider uppercase text-muted-foreground/80"
            >
              <span>{token.label}</span>
              <span className="size-1 rounded-full bg-primary/60" />
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
