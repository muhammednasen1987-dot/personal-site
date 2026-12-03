"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import {
  EASE_OUT_EXPO,
  useIsRtl,
  useMotionReduced,
} from "@/components/motion";
import { cn } from "@/lib/utils";

export type LightboxSlide = {
  src: string;
  width: number;
  height: number;
  device: "desktop" | "mobile";
  alt: string;
  caption?: string;
};

export type LightboxLabels = {
  lightboxLabel: string;
  previousImage: string;
  nextImage: string;
  closeLabel: string;
  desktopView: string;
  mobileView: string;
};

type LightboxContextValue = {
  openAt: (index: number) => void;
  openBySrc: (src: string) => void;
  close: () => void;
  slideCount: number;
};

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useCaseStudyLightbox() {
  return useContext(LightboxContext);
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CaseStudyLightboxProvider({
  slides,
  labels,
  children,
}: {
  slides: readonly LightboxSlide[];
  labels: LightboxLabels;
  children: ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [mounted, setMounted] = useState(false);

  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isRtl = useIsRtl();
  const reduced = useMotionReduced();

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const openAt = useCallback(
    (index: number) => {
      if (slides.length === 0) return;
      const clamped = ((index % slides.length) + slides.length) % slides.length;
      if (document.activeElement instanceof HTMLElement) {
        openerRef.current = document.activeElement;
      }
      setDirection(1);
      setActiveIndex(clamped);
    },
    [slides.length]
  );

  const openBySrc = useCallback(
    (src: string) => {
      const idx = slides.findIndex((slide) => slide.src === src);
      if (idx >= 0) {
        openAt(idx);
      } else if (slides.length > 0) {
        openAt(0);
      }
    },
    [openAt, slides]
  );

  const step = useCallback(
    (delta: 1 | -1) => {
      setDirection(delta);
      setActiveIndex((prev) => {
        if (prev === null || slides.length === 0) return prev;
        return (prev + delta + slides.length) % slides.length;
      });
    },
    [slides.length]
  );

  const jumpTo = useCallback((target: number) => {
    setActiveIndex((prev) => {
      if (prev === null || prev === target) return prev;
      setDirection(target > prev ? 1 : -1);
      return target;
    });
  }, []);

  const isOpen = activeIndex !== null;

  // Body scroll lock, focus initialization, and focus restoration
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      openerRef.current?.focus();
    };
  }, [isOpen]);

  // Keyboard navigation + focus trap while open
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (slides.length > 1) {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          step(isRtl ? -1 : 1);
          return;
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(isRtl ? 1 : -1);
          return;
        }
        if (event.key === "Home") {
          event.preventDefault();
          jumpTo(0);
          return;
        }
        if (event.key === "End") {
          event.preventDefault();
          jumpTo(slides.length - 1);
          return;
        }
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter(
          (el) =>
            el.getClientRects().length > 0 &&
            window.getComputedStyle(el).visibility !== "hidden"
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const current = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!current || current === first || !dialogRef.current.contains(current)) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          !current ||
          current === last ||
          !dialogRef.current.contains(current)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, close, isRtl, jumpTo, slides.length, step]);

  const contextValue = useMemo(
    () => ({
      openAt,
      openBySrc,
      close,
      slideCount: slides.length,
    }),
    [close, openAt, openBySrc, slides.length]
  );

  const currentSlide = activeIndex !== null ? slides[activeIndex] : null;
  const slideOffset = (isRtl ? -direction : direction) * 28;

  return (
    <LightboxContext.Provider value={contextValue}>
      {children}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeIndex !== null && currentSlide && (
              <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={labels.lightboxLabel}
                initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.22, ease: EASE_OUT_EXPO }
                }
                className="fixed inset-0 z-50 flex flex-col bg-background/94 backdrop-blur-xl"
                onClick={(event) => {
                  if (event.target === event.currentTarget) {
                    close();
                  }
                }}
              >
                {/* Top bar */}
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border/80 bg-card/75 px-4 py-3 backdrop-blur-md sm:px-6">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-primary-border bg-primary-soft px-2.5 py-1 text-xs font-semibold text-accent-text">
                      {currentSlide.device === "desktop" ? (
                        <Monitor className="size-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Smartphone
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>
                        {currentSlide.device === "desktop"
                          ? labels.desktopView
                          : labels.mobileView}
                      </span>
                    </span>
                    <span
                      dir="ltr"
                      className="rounded-md border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs font-medium text-muted-foreground"
                    >
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(slides.length).padStart(2, "0")}
                    </span>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={close}
                    aria-label={labels.closeLabel}
                    className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-border-strong bg-card px-3 text-sm font-medium text-foreground shadow-xs transition-colors hover:border-primary-border hover:bg-surface-2"
                  >
                    <kbd
                      dir="ltr"
                      className="hidden rounded border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-[0.68rem] font-medium text-muted-foreground sm:inline"
                    >
                      ESC
                    </kbd>
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Main media stage */}
                <div
                  className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-5 sm:px-16 sm:py-8"
                  onClick={(event) => {
                    if (event.target === event.currentTarget) {
                      close();
                    }
                  }}
                >
                  {slides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label={labels.previousImage}
                      className="absolute start-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-card/90 text-foreground shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-primary-border hover:bg-surface-2 hover:text-accent-text motion-reduce:hover:scale-100 sm:inline-flex"
                    >
                      <ChevronLeft
                        className="size-5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </button>
                  )}

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={currentSlide.src}
                      initial={
                        reduced
                          ? { opacity: 1 }
                          : { opacity: 0, x: slideOffset, scale: 0.985 }
                      }
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={
                        reduced
                          ? { opacity: 0 }
                          : { opacity: 0, x: -slideOffset, scale: 0.985 }
                      }
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { duration: 0.28, ease: EASE_OUT_EXPO }
                      }
                      className={cn(
                        "relative flex max-h-full max-w-full items-center justify-center",
                        currentSlide.device === "mobile"
                          ? "rounded-[28px] border-2 border-border-strong bg-surface-2 p-2.5 shadow-2xl"
                          : "overflow-hidden rounded-xl border border-border-strong bg-card hero-frame-shadow"
                      )}
                    >
                      {currentSlide.device === "mobile" ? (
                        <div className="overflow-hidden rounded-[20px] border border-border bg-card">
                          <Image
                            src={currentSlide.src}
                            alt={currentSlide.alt}
                            width={currentSlide.width}
                            height={currentSlide.height}
                            sizes="(max-width: 640px) 85vw, 340px"
                            className="max-h-[66dvh] w-auto object-contain"
                            priority
                          />
                        </div>
                      ) : (
                        <Image
                          src={currentSlide.src}
                          alt={currentSlide.alt}
                          width={currentSlide.width}
                          height={currentSlide.height}
                          sizes="(max-width: 1200px) 92vw, 1080px"
                          className="max-h-[68dvh] w-auto max-w-[min(92vw,1080px)] object-contain"
                          priority
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {slides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label={labels.nextImage}
                      className="absolute end-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-card/90 text-foreground shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-primary-border hover:bg-surface-2 hover:text-accent-text motion-reduce:hover:scale-100 sm:inline-flex"
                    >
                      <ChevronRight
                        className="size-5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>

                {/* Caption & filmstrip controls */}
                <div className="shrink-0 border-t border-border/80 bg-card/80 px-4 py-3.5 backdrop-blur-md sm:px-6">
                  <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
                    {currentSlide.caption && (
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {currentSlide.caption}
                      </p>
                    )}

                    {slides.length > 1 && (
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => step(-1)}
                          aria-label={labels.previousImage}
                          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border-strong bg-card text-foreground transition-colors hover:bg-surface-2 sm:hidden"
                        >
                          <ChevronLeft
                            className="size-4 rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </button>

                        <div
                          className="flex items-center gap-1.5"
                          role="tablist"
                          aria-label={labels.lightboxLabel}
                        >
                          {slides.map((slide, idx) => {
                            const selected = idx === activeIndex;
                            return (
                              <button
                                key={slide.src}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                aria-label={`${idx + 1} / ${slides.length}`}
                                onClick={() => jumpTo(idx)}
                                className={cn(
                                  "h-2 cursor-pointer rounded-full transition-all duration-300",
                                  selected
                                    ? "w-7 bg-primary"
                                    : "w-2 bg-border-strong hover:bg-muted-foreground"
                                )}
                              />
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => step(1)}
                          aria-label={labels.nextImage}
                          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border-strong bg-card text-foreground transition-colors hover:bg-surface-2 sm:hidden"
                        >
                          <ChevronRight
                            className="size-4 rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </LightboxContext.Provider>
  );
}
