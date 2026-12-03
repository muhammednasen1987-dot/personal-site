"use client";

import {
  SpotlightCard,
  Stagger,
  StaggerItem,
  useIsRtl,
} from "@/components/motion";
import { cn } from "@/lib/utils";

export type CaseStudyFeatureItem = {
  key: string;
  title: string;
  body: string;
};

type BentoLayout = {
  spanClass: string;
  featured: boolean;
  wideHorizontal?: boolean;
};

function getBentoLayout(index: number, total: number): BentoLayout {
  if (total === 6) {
    const map: BentoLayout[] = [
      { spanClass: "md:col-span-7", featured: true },
      { spanClass: "md:col-span-5", featured: false },
      { spanClass: "md:col-span-5", featured: false },
      { spanClass: "md:col-span-7", featured: true },
      { spanClass: "md:col-span-6", featured: false },
      { spanClass: "md:col-span-6", featured: false },
    ];
    return map[index];
  }

  if (total === 5) {
    const map: BentoLayout[] = [
      { spanClass: "md:col-span-12", featured: true, wideHorizontal: true },
      { spanClass: "md:col-span-7", featured: true },
      { spanClass: "md:col-span-5", featured: false },
      { spanClass: "md:col-span-5", featured: false },
      { spanClass: "md:col-span-7", featured: true },
    ];
    return map[index];
  }

  if (total === 4) {
    const map: BentoLayout[] = [
      { spanClass: "md:col-span-7", featured: true },
      { spanClass: "md:col-span-5", featured: false },
      { spanClass: "md:col-span-5", featured: false },
      { spanClass: "md:col-span-7", featured: true },
    ];
    return map[index];
  }

  // General fallback: clean paired rows, full-width for an odd final item
  if (total % 2 === 1 && index === total - 1) {
    return { spanClass: "md:col-span-12", featured: true, wideHorizontal: true };
  }
  const pairIndex = Math.floor(index / 2);
  const isFirstInPair = index % 2 === 0;
  if (pairIndex % 2 === 0) {
    return isFirstInPair
      ? { spanClass: "md:col-span-7", featured: true }
      : { spanClass: "md:col-span-5", featured: false };
  }
  return isFirstInPair
    ? { spanClass: "md:col-span-5", featured: false }
    : { spanClass: "md:col-span-7", featured: true };
}

export function FeaturesBento({
  features,
}: {
  features: readonly CaseStudyFeatureItem[];
}) {
  const isRtl = useIsRtl();
  const maskOrigin = isRtl ? "top left" : "top right";

  return (
    <Stagger
      as="ol"
      stagger={0.075}
      amount={0.08}
      className="mt-7 grid gap-4 sm:gap-5 md:grid-cols-12"
    >
      {features.map((feature, index) => {
        const layout = getBentoLayout(index, features.length);
        const indexLabel = String(index + 1).padStart(2, "0");

        return (
          <StaggerItem
            key={feature.key}
            as="li"
            y={16}
            className={cn("flex", layout.spanClass)}
          >
            <SpotlightCard
              as="div"
              className={cn(
                "group relative flex w-full flex-col justify-between p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7",
                layout.featured && "border-primary-border/55 bg-card"
              )}
            >
              {/* Subtle top hairline & dot texture on featured bento tiles */}
              {layout.featured && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-primary/70 via-secondary-accent/45 to-transparent rtl:bg-gradient-to-l"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute end-0 top-0 h-32 w-44 opacity-60"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, var(--dot-color) 1.25px, transparent 1.25px)",
                      backgroundSize: "16px 16px",
                      WebkitMaskImage: `radial-gradient(ellipse at ${maskOrigin}, #000 10%, transparent 72%)`,
                      maskImage: `radial-gradient(ellipse at ${maskOrigin}, #000 10%, transparent 72%)`,
                    }}
                  />
                </>
              )}

              <div
                className={cn(
                  "relative z-10 flex h-full flex-col gap-3.5",
                  layout.wideHorizontal &&
                    "md:grid md:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] md:items-center md:gap-8"
                )}
              >
                <div className="flex flex-col items-start gap-3.5">
                  <div className="flex w-full items-center justify-between gap-3">
                    <span className="step-badge" dir="ltr">
                      {indexLabel}
                    </span>
                    {!layout.wideHorizontal && (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-px flex-1 max-w-[48px] transition-all duration-300 group-hover:max-w-[68px]",
                          layout.featured
                            ? "bg-gradient-to-r from-primary/50 to-transparent rtl:bg-gradient-to-l"
                            : "bg-border"
                        )}
                      />
                    )}
                  </div>

                  <h3
                    className={cn(
                      "font-heading font-semibold leading-snug tracking-[var(--heading-tracking)] text-foreground transition-colors group-hover:text-accent-text",
                      layout.featured ? "text-[1.14rem] sm:text-[1.2rem]" : "text-[1.06rem]"
                    )}
                  >
                    {feature.title}
                  </h3>
                </div>

                <p
                  className={cn(
                    "text-[0.93rem] leading-relaxed text-muted-foreground",
                    layout.wideHorizontal &&
                      "md:border-s md:border-border/75 md:ps-8"
                  )}
                >
                  {feature.body}
                </p>
              </div>
            </SpotlightCard>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
