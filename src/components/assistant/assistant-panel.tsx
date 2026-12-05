"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Bot, Loader2, RotateCcw, Send, Sparkles, X } from "lucide-react";
import {
  EASE_OUT_EXPO,
  useIsRtl,
  useMotionReduced,
} from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import type { Dictionary, Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { AssistantMessage } from "./assistant-message";
import {
  ASSISTANT_MAX_INPUT_CHARS,
  type AssistantChatMessage,
} from "./types";

type AssistantCopy = Dictionary["assistant"];

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function subscribeMobile(callback: () => void) {
  const media = window.matchMedia("(max-width: 639px)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getMobileSnapshot(): boolean {
  return window.matchMedia("(max-width: 639px)").matches;
}

function getServerMobileSnapshot(): boolean {
  return false;
}

export function AssistantPanel({
  open,
  onClose,
  locale,
  copy,
  messages,
  sending,
  onSend,
  onReset,
  onNavigateAway,
  onContactHandoff,
  launcherRef,
}: {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  copy: AssistantCopy;
  messages: readonly AssistantChatMessage[];
  sending: boolean;
  onSend: (text: string) => void;
  onReset: () => void;
  onNavigateAway: () => void;
  onContactHandoff: (recommendedSlugs?: readonly string[]) => void;
  launcherRef: RefObject<HTMLButtonElement | null>;
}) {
  const [mounted, setMounted] = useState(false);
  const [input, setInput] = useState("");

  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const skipFocusRestoreRef = useRef(false);
  const wasOpenRef = useRef(false);

  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getServerMobileSnapshot
  );
  const isRtl = useIsRtl();
  const reduced = useMotionReduced();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-resize composer textarea
  useEffect(() => {
    const node = textareaRef.current;
    if (!node) return;
    node.style.height = "auto";
    node.style.height = `${Math.min(node.scrollHeight, 120)}px`;
  }, [input, open]);

  // Auto-scroll to latest message or typing indicator
  useEffect(() => {
    if (!open) return;
    bottomRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "end",
    });
  }, [messages.length, sending, open, reduced]);

  // Body scroll lock on mobile sheet, initial focus, and focus restoration
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      skipFocusRestoreRef.current = false;

      let prevOverflow: string | null = null;
      if (isMobile) {
        prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }

      const focusFrame = window.requestAnimationFrame(() => {
        if (isMobile) {
          closeButtonRef.current?.focus();
        } else if (textareaRef.current && !textareaRef.current.disabled) {
          textareaRef.current.focus();
        } else {
          closeButtonRef.current?.focus();
        }
      });

      return () => {
        window.cancelAnimationFrame(focusFrame);
        if (prevOverflow !== null) {
          document.body.style.overflow = prevOverflow;
        }
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      if (!skipFocusRestoreRef.current) {
        const restoreFrame = window.requestAnimationFrame(() => {
          launcherRef.current?.focus();
        });
        return () => window.cancelAnimationFrame(restoreFrame);
      }
    }
  }, [open, isMobile, launcherRef]);

  // Escape closes + Tab focus trap
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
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
          if (
            !current ||
            current === first ||
            !dialogRef.current.contains(current)
          ) {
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
  }, [open, onClose]);

  function submitText(text: string) {
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    setInput("");
    onSend(trimmed);
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitText(input);
  }

  function handleTextareaKeyDown(
    event: ReactKeyboardEvent<HTMLTextAreaElement>
  ) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submitText(input);
    }
  }

  function handleProjectNavigate() {
    skipFocusRestoreRef.current = true;
    onNavigateAway();
  }

  function handleHandoffClick(recommendedSlugs?: readonly string[]) {
    skipFocusRestoreRef.current = true;
    onContactHandoff(recommendedSlugs);
  }

  function handleResetClick() {
    setInput("");
    onReset();
    window.requestAnimationFrame(() => {
      if (!isMobile) {
        textareaRef.current?.focus();
      }
    });
  }

  if (!mounted) return null;

  const panelInitial = reduced
    ? { opacity: 1 }
    : isMobile
      ? { opacity: 0, y: 44 }
      : { opacity: 0, x: isRtl ? -40 : 40 };

  const panelAnimate = { opacity: 1, x: 0, y: 0 };

  const panelExit = reduced
    ? { opacity: 0 }
    : isMobile
      ? { opacity: 0, y: 28 }
      : { opacity: 0, x: isRtl ? -24 : 24 };

  const nearLimit = input.length >= ASSISTANT_MAX_INPUT_CHARS - 60;
  const canSend = !sending && input.trim().length > 0;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 overflow-hidden"
          data-slot="assistant-layer"
        >
          {/* Backdrop */}
          <motion.div
            aria-hidden="true"
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.24, ease: EASE_OUT_EXPO }
            }
            onClick={onClose}
            className="absolute inset-0 bg-foreground/20 backdrop-blur-[2px] dark:bg-black/55"
          />

          {/* Docked Side Sheet (Desktop) / Full-Height Bottom Sheet (Mobile) */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal={isMobile ? "true" : undefined}
            aria-labelledby={titleId}
            initial={panelInitial}
            animate={panelAnimate}
            exit={panelExit}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.48, ease: EASE_OUT_EXPO }
            }
            className={cn(
              "absolute flex flex-col overflow-hidden border-border-strong/85 bg-card text-foreground shadow-[var(--shadow-hero-frame)]",
              isMobile
                ? "inset-x-0 bottom-0 top-2 rounded-t-[16px] border-x border-t"
                : "inset-y-3 end-3 w-[min(404px,calc(100vw-1.5rem))] rounded-[16px] border"
            )}
          >
            {/* Signature top specular hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-primary/75 to-transparent"
            />

            {/* Mobile sheet grabber */}
            {isMobile ? (
              <div
                aria-hidden="true"
                className="flex shrink-0 justify-center pt-2 pb-0.5"
              >
                <span className="h-1 w-9 rounded-full bg-border-strong/80" />
              </div>
            ) : null}

            {/* Header */}
            <header className="relative z-10 flex shrink-0 items-center justify-between gap-2.5 border-b border-border/85 bg-card px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] border border-primary-border bg-primary-soft text-accent-text"
                >
                  <Sparkles className="size-4" />
                </span>
                <div className="min-w-0">
                  <h2
                    id={titleId}
                    className="truncate font-heading text-[0.98rem] font-bold leading-tight text-foreground"
                  >
                    {copy.name}
                  </h2>
                  <div className="mt-1 flex items-center">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-[8px] border border-secondary-accent-border bg-secondary-accent-soft px-2 py-0.5 text-[0.7rem] font-semibold leading-none text-secondary-accent-text",
                        locale !== "ar" && "font-mono"
                      )}
                    >
                      <Bot className="size-3 shrink-0" aria-hidden="true" />
                      <span>{copy.badge}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleResetClick}
                  disabled={messages.length === 0 && !sending}
                  aria-label={copy.newChat}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[10px] border border-border bg-surface-2/65 px-2.5 text-xs font-medium text-muted-foreground transition-[border-color,background-color,color] duration-200 hover:border-primary-border hover:bg-surface-2 hover:text-foreground disabled:pointer-events-none disabled:opacity-45 motion-reduce:transition-none"
                >
                  <RotateCcw className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden min-[360px]:inline">
                    {copy.newChat}
                  </span>
                </button>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={copy.close}
                  className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-border bg-card text-muted-foreground transition-[border-color,background-color,color] duration-200 hover:border-primary-border hover:bg-surface-2 hover:text-foreground motion-reduce:transition-none"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Scrollable Messages Viewport */}
            <div
              role="region"
              aria-label={copy.messagesLabel}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-background/65 px-3.5 py-4"
            >
              {/* Welcome Card (empty conversation) */}
              {messages.length === 0 ? (
                <div className="rounded-[12px] border border-border bg-card p-4 shadow-[var(--shadow-card)]">
                  <p className="font-heading text-[0.98rem] font-semibold leading-snug text-foreground">
                    {copy.welcomeTitle}
                  </p>
                  <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted-foreground">
                    {copy.welcomeBody}
                  </p>
                  <div
                    role="group"
                    aria-label={copy.quickPromptsLabel}
                    className="mt-3.5 flex flex-wrap gap-2"
                  >
                    {copy.quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        disabled={sending}
                        onClick={() => submitText(prompt)}
                        className="cursor-pointer rounded-[10px] border border-primary-border/90 bg-primary-soft/70 px-3 py-1.5 text-start text-[0.82rem] font-medium text-accent-text transition-[border-color,background-color,transform] duration-200 ease-[var(--ease-out-expo)] hover:-translate-y-px hover:border-primary hover:bg-primary-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Live Conversation Thread */}
              <div
                aria-live="polite"
                aria-relevant="additions text"
                className={cn("space-y-3.5", messages.length > 0 && "pb-1")}
              >
                {messages.map((message) => (
                  <AssistantMessage
                    key={message.id}
                    message={message}
                    locale={locale}
                    copy={copy}
                    onNavigate={handleProjectNavigate}
                    onContactHandoff={handleHandoffClick}
                  />
                ))}

                {sending ? (
                  <TypingIndicator label={copy.thinking} reduced={reduced} />
                ) : null}
              </div>

              <div ref={bottomRef} aria-hidden="true" className="h-1" />
            </div>

            {/* Composer Footer */}
            <footer className="shrink-0 border-t border-border/85 bg-card px-3.5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
              <form
                onSubmit={handleFormSubmit}
                className="flex items-end gap-2"
              >
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={input}
                  maxLength={ASSISTANT_MAX_INPUT_CHARS}
                  disabled={sending}
                  aria-label={copy.inputLabel}
                  placeholder={copy.inputPlaceholder}
                  onChange={(event) =>
                    setInput(
                      event.target.value.slice(0, ASSISTANT_MAX_INPUT_CHARS)
                    )
                  }
                  onKeyDown={handleTextareaKeyDown}
                  className="max-h-[120px] min-h-[40px] flex-1 resize-none overflow-y-auto rounded-[10px] border border-input bg-surface-2/45 px-3 py-2 text-[0.9rem] leading-snug text-foreground outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-muted-foreground/85 focus-visible:border-primary focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:bg-surface-2 disabled:opacity-60 motion-reduce:transition-none"
                />

                <button
                  type="submit"
                  disabled={!canSend}
                  aria-label={copy.send}
                  className={cn(
                    buttonVariants({ variant: "default", size: "icon-lg" }),
                    "size-10 shrink-0 rounded-[10px]"
                  )}
                >
                  {sending ? (
                    <Loader2
                      className="size-4 animate-spin motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                  ) : (
                    <Send
                      className="size-4 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </form>

              <div className="mt-2 flex items-center justify-between gap-2 px-0.5 text-[0.7rem] text-muted-foreground">
                <span className="truncate">
                  {isMobile ? copy.badge : copy.composerHint}
                </span>
                <span
                  dir="ltr"
                  aria-label={`${copy.charCountAria}: ${input.length} / ${ASSISTANT_MAX_INPUT_CHARS}`}
                  className={cn(
                    "shrink-0 font-mono text-[0.7rem] tabular-nums",
                    nearLimit
                      ? "font-semibold text-accent-text"
                      : "text-muted-foreground"
                  )}
                >
                  {input.length} / {ASSISTANT_MAX_INPUT_CHARS}
                </span>
              </div>
            </footer>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}

function TypingIndicator({
  label,
  reduced,
}: {
  label: string;
  reduced: boolean;
}) {
  return (
    <div className="flex items-start">
      <div
        role="status"
        className="inline-flex items-center gap-1.5 rounded-[12px] rounded-es-[4px] border border-border bg-card px-3.5 py-3 shadow-xs"
      >
        <span className="sr-only">{label}</span>
        {[0, 1, 2].map((index) =>
          reduced ? (
            <span
              key={index}
              aria-hidden="true"
              className="size-1.5 rounded-full bg-accent-text/75"
            />
          ) : (
            <motion.span
              key={index}
              aria-hidden="true"
              className="size-1.5 rounded-full bg-accent-text"
              initial={{ opacity: 0.3, scale: 0.85 }}
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.1, 0.85] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: index * 0.16,
                ease: "easeInOut",
              }}
            />
          )
        )}
      </div>
    </div>
  );
}
