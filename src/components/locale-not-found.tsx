"use client";

import { useEffect, type CSSProperties } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight, Home } from "lucide-react";
import {
  EASE_OUT_EXPO,
  Magnetic,
  useMotionReduced,
} from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { defaultLocale, isLocale, localePath, t } from "@/lib/i18n";
import { displayName } from "@/lib/site";
import { cn } from "@/lib/utils";

export function LocaleNotFound() {
  const params = useParams<{ locale?: string }>();
  const locale =
    typeof params?.locale === "string" && isLocale(params.locale)
      ? params.locale
      : defaultLocale;
  const copy = t(locale);
  const pageTitle = `${copy.notFound.title} · ${displayName(locale)}`;
  const reduced = useMotionReduced();

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <section className="aurora-surface relative flex min-h-[74vh] items-center overflow-hidden">
      <div className="aurora-layer" aria-hidden="true">
        <div className="aurora-orb aurora-orb-primary" />
        <div className="aurora-orb aurora-orb-secondary" />
        <div className="grain-layer" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
        {/* Tasteful Animated Signal-Break Illustration */}
        <div
          className="motion-enter mb-8 w-full max-w-[390px]"
          style={{ "--enter-delay": "0ms" } as CSSProperties}
        >
          <NotFoundIllustration reduced={reduced} />
        </div>

        <span
          dir="ltr"
          className="motion-enter meta-tag"
          style={{ "--enter-delay": "70ms" } as CSSProperties}
        >
          ERR // 404
        </span>

        <h1
          className="motion-enter heading-page mt-4 text-foreground"
          style={{ "--enter-delay": "130ms" } as CSSProperties}
        >
          {copy.notFound.title}
        </h1>

        <p
          className="motion-enter mt-3.5 max-w-lg text-[1rem] leading-relaxed text-pretty text-muted-foreground"
          style={{ "--enter-delay": "190ms" } as CSSProperties}
        >
          {copy.notFound.description}
        </p>

        <div
          className="motion-enter mt-8 flex flex-wrap items-center justify-center gap-3"
          style={{ "--enter-delay": "250ms" } as CSSProperties}
        >
          <Magnetic strength={0.2} maxOffset={6}>
            <Link
              href={localePath(locale, "/")}
              className={cn(
                buttonVariants({ variant: "default" }),
                "btn-primary-surface btn-shine btn-interactive"
              )}
            >
              <Home className="size-4" aria-hidden="true" />
              <span>{copy.notFound.home}</span>
            </Link>
          </Magnetic>

          <Link
            href={localePath(locale, "/work")}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "btn-interactive"
            )}
          >
            <span>{copy.nav.work}</span>
            <ArrowRight
              className="size-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </Link>

          <Link
            href={localePath(locale, "/contact")}
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "btn-interactive"
            )}
          >
            <span>{copy.nav.contact}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function NotFoundIllustration({ reduced }: { reduced: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="surface-card relative overflow-hidden p-4 sm:p-5"
    >
      <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

      <svg
        viewBox="0 0 360 164"
        fill="none"
        className="block h-auto w-full"
        role="presentation"
      >
        {/* Subtle technical grid hairlines */}
        <g stroke="var(--border)" strokeOpacity="0.65" strokeWidth="1">
          <line x1="20" y1="36" x2="340" y2="36" strokeDasharray="3 5" />
          <line x1="20" y1="128" x2="340" y2="128" strokeDasharray="3 5" />
          <line x1="90" y1="14" x2="90" y2="150" strokeDasharray="3 5" />
          <line x1="270" y1="14" x2="270" y2="150" strokeDasharray="3 5" />
        </g>

        {/* Coordinate crosshair ticks */}
        <g stroke="var(--muted-foreground)" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round">
          <path d="M26 22h6M29 19v6" />
          <path d="M328 22h6M331 19v6" />
          <path d="M26 142h6M29 139v6" />
          <path d="M328 142h6M331 139v6" />
        </g>

        {/* Left route trace (active signal approaching break) */}
        <motion.path
          d="M78 82 C106 82, 114 58, 138 66"
          stroke="var(--primary)"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={
            reduced ? { duration: 0 } : { duration: 0.9, ease: EASE_OUT_EXPO }
          }
        />

        {/* Right route trace (disconnected dashed segment) */}
        <motion.path
          d="M222 98 C246 106, 254 82, 282 82"
          stroke="var(--secondary-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="5 5"
          initial={reduced ? { opacity: 0.8 } : { opacity: 0 }}
          animate={reduced ? { opacity: 0.8 } : { opacity: [0.35, 0.85, 0.35] }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
          }
        />

        {/* Subtle travelling pulse dot along left node */}
        {!reduced ? (
          <motion.circle
            r="3.2"
            fill="var(--primary)"
            initial={{ cx: 82, cy: 82, opacity: 0 }}
            animate={{
              cx: [82, 112, 136],
              cy: [82, 69, 66],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              repeatDelay: 0.7,
              ease: "easeInOut",
            }}
          />
        ) : null}

        {/* Left active node */}
        <g>
          {!reduced ? (
            <motion.circle
              cx="54"
              cy="82"
              r="22"
              stroke="var(--primary)"
              strokeWidth="1.2"
              initial={{ scale: 0.85, opacity: 0.55 }}
              animate={{ scale: 1.28, opacity: 0 }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "easeOut",
              }}
              style={{ transformOrigin: "54px 82px" }}
            />
          ) : null}
          <rect
            x="30"
            y="58"
            width="48"
            height="48"
            rx="12"
            fill="var(--primary-soft)"
            stroke="var(--primary-border)"
            strokeWidth="1.5"
          />
          <circle cx="54" cy="82" r="8" fill="var(--primary)" fillOpacity="0.22" />
          <circle cx="54" cy="82" r="4" fill="var(--primary)" />
        </g>

        {/* Right missing / ghost node */}
        <motion.g
          initial={reduced ? { opacity: 0.85 } : { opacity: 0.45 }}
          animate={reduced ? { opacity: 0.85 } : { opacity: [0.45, 0.9, 0.45] }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <rect
            x="282"
            y="58"
            width="48"
            height="48"
            rx="12"
            fill="var(--secondary-accent-soft)"
            stroke="var(--secondary-accent-border)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M300 76L312 88M312 76L300 88"
            stroke="var(--secondary-accent-text)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Floating central 404 terminal module */}
        <motion.g
          animate={reduced ? undefined : { y: [-3, 3, -3] }}
          transition={
            reduced
              ? undefined
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <rect
            x="134"
            y="48"
            width="92"
            height="68"
            rx="14"
            fill="var(--card)"
            stroke="var(--primary-border)"
            strokeWidth="1.6"
          />
          {/* Terminal top chrome dots */}
          <circle cx="149" cy="61" r="2.3" fill="var(--primary)" fillOpacity="0.7" />
          <circle cx="158" cy="61" r="2.3" fill="var(--secondary-accent)" fillOpacity="0.65" />
          <circle cx="167" cy="61" r="2.3" fill="var(--border-strong)" />
          <line x1="135" y1="70" x2="225" y2="70" stroke="var(--border)" strokeWidth="1" />

          {/* Crisp 404 mono text */}
          <text
            x="176"
            y="100"
            textAnchor="middle"
            fill="var(--accent-text)"
            fontFamily="var(--font-mono-stack)"
            fontSize="24"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            404
          </text>

          {/* Subtle blinking terminal cursor */}
          <motion.rect
            x="208"
            y="83"
            width="3"
            height="18"
            rx="1.2"
            fill="var(--primary)"
            animate={reduced ? { opacity: 0.85 } : { opacity: [1, 0.12, 1] }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 1.15, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </motion.g>
      </svg>
    </div>
  );
}
