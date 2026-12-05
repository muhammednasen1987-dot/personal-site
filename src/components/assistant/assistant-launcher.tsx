"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { EASE_OUT_EXPO, useMotionReduced } from "@/components/motion";
import {
  currentPath,
  localePath,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { AssistantPanel } from "./assistant-panel";
import {
  buildContactHandoffPayload,
  saveContactHandoff,
  useAssistant,
} from "./use-assistant";

type AssistantCopy = Dictionary["assistant"];

const COLLISION_SELECTORS =
  'main form button[type="submit"], footer button[type="button"]';

export function AssistantLauncher({
  locale,
  copy,
}: {
  locale: Locale;
  copy: AssistantCopy;
}) {
  const { enabled, messages, sending, sendMessage, resetChat } = useAssistant({
    locale,
    copy,
  });

  const [open, setOpen] = useState(false);
  const [avoidOffsetY, setAvoidOffsetY] = useState(0);

  const anchorRef = useRef<HTMLDivElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const offsetRef = useRef(0);
  const router = useRouter();
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  const reduced = useMotionReduced();

  offsetRef.current = avoidOffsetY;

  // Close sheet cleanly if route changes externally (e.g. browser back/forward)
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  // Prevent launcher from overlapping the contact form submit button or footer back-to-top button
  useEffect(() => {
    if (!enabled || open) {
      if (offsetRef.current !== 0) {
        setAvoidOffsetY(0);
      }
      return;
    }

    let rafId = 0;
    let postScrollTimer = 0;

    const recomputeOffset = () => {
      rafId = 0;
      const anchor = anchorRef.current;
      if (!anchor) return;

      // anchorRef is never transformed, so its rect is always the true resting box
      const restingRect = anchor.getBoundingClientRect();
      if (restingRect.width === 0 || restingRect.height === 0) return;

      const targets = document.querySelectorAll<HTMLElement>(COLLISION_SELECTORS);
      let nextShift = 0;

      targets.forEach((target) => {
        const rect = target.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const overlapsHorizontally =
          restingRect.right > rect.left - 8 && restingRect.left < rect.right + 8;
        const overlapsVertically =
          restingRect.bottom > rect.top - 10 && restingRect.top < rect.bottom + 10;

        if (overlapsHorizontally && overlapsVertically) {
          const neededShift = Math.ceil(restingRect.bottom - rect.top + 12);
          const maxSafeShift = Math.max(0, Math.floor(restingRect.top - 84));
          const bounded = Math.min(Math.max(neededShift, 0), maxSafeShift);
          if (bounded > nextShift) {
            nextShift = bounded;
          }
        }
      });

      if (nextShift !== offsetRef.current) {
        setAvoidOffsetY(nextShift);
      }
    };

    const scheduleRecompute = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(recomputeOffset);
      }
      window.clearTimeout(postScrollTimer);
      postScrollTimer = window.setTimeout(recomputeOffset, 220);
    };

    scheduleRecompute();
    const settleTimer = window.setTimeout(recomputeOffset, 450);
    window.addEventListener("scroll", scheduleRecompute, { passive: true });
    window.addEventListener("resize", scheduleRecompute, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.clearTimeout(postScrollTimer);
      window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", scheduleRecompute);
      window.removeEventListener("resize", scheduleRecompute);
    };
  }, [enabled, open, pathname]);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const handleContactHandoff = useCallback(
    (recommendedSlugs?: readonly string[]) => {
      const payload = buildContactHandoffPayload(messages, recommendedSlugs);
      saveContactHandoff(payload);
      setOpen(false);
      const contactHref = localePath(locale, "/contact");
      if (currentPath(pathname) !== "/contact") {
        router.push(contactHref);
      }
    },
    [locale, messages, pathname, router]
  );

  if (!enabled) {
    return null;
  }

  return (
    <>
      <div
        ref={anchorRef}
        className="pointer-events-none fixed z-40 bottom-[calc(1rem+env(safe-area-inset-bottom))] ltr:right-[calc(1rem+env(safe-area-inset-right))] rtl:left-[calc(1rem+env(safe-area-inset-left))] sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:ltr:right-[calc(1.5rem+env(safe-area-inset-right))] sm:rtl:left-[calc(1.5rem+env(safe-area-inset-left))]"
      >
        <div
          className={cn(
            !reduced &&
              "transition-transform duration-200 ease-[var(--ease-out-expo)]"
          )}
          style={{
            transform:
              avoidOffsetY > 0
                ? `translate3d(0, -${avoidOffsetY}px, 0)`
                : undefined,
          }}
        >
          <motion.button
            ref={launcherRef}
            data-slot="assistant-launcher"
            type="button"
            aria-label={open ? copy.launcherAriaClose : copy.launcherAriaOpen}
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-hidden={open || undefined}
            tabIndex={open ? -1 : 0}
            onClick={() => setOpen((prev) => !prev)}
            initial={
              reduced ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.96 }
            }
            animate={
              open
                ? { opacity: 0, scale: 0.94 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.24, ease: EASE_OUT_EXPO }
            }
            className={cn(
              "group inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-primary-border/90 bg-card/95 ps-1.5 pe-3.5 text-[0.84rem] font-semibold text-foreground shadow-[var(--shadow-card)] backdrop-blur-md transition-[border-color,background-color,box-shadow,translate] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-primary hover:bg-card hover:shadow-[var(--shadow-card-hover)] active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:h-11 sm:gap-2.5 sm:ps-2 sm:pe-4 sm:text-[0.86rem]",
              open ? "pointer-events-none" : "pointer-events-auto"
            )}
          >
            <span
              aria-hidden="true"
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs transition-transform duration-200 ease-[var(--ease-out-expo)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            >
              <Sparkles className="size-3.5" />
            </span>
            <span className="whitespace-nowrap">{copy.launcherLabel}</span>
          </motion.button>
        </div>
      </div>

      <AssistantPanel
        open={open}
        onClose={handleClose}
        locale={locale}
        copy={copy}
        messages={messages}
        sending={sending}
        onSend={sendMessage}
        onReset={resetChat}
        onNavigateAway={handleClose}
        onContactHandoff={handleContactHandoff}
        launcherRef={launcherRef}
      />
    </>
  );
}
