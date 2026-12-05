"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ChevronDown,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import {
  ASSISTANT_HANDOFF_EVENT,
  ASSISTANT_HANDOFF_KEY,
} from "@/components/assistant/types";
import {
  EASE_OUT_EXPO,
  Magnetic,
  useMotionReduced,
} from "@/components/motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_LIMITS,
  isProjectType,
  isValidEmail,
  PROJECT_TYPE_I18N_KEYS,
  PROJECT_TYPES,
  type ProjectType,
} from "@/lib/contact";
import type { Dictionary, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "fallback" | "error";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

type ApiResponse = {
  ok?: boolean;
  error?: string;
  fields?: Record<string, string>;
};

const GLOW_CONTROL_CLASSES =
  "bg-surface-2/40 hover:border-border-strong hover:bg-background/85 focus-visible:border-primary focus-visible:bg-background focus-visible:ring-0 focus-visible:shadow-[0_0_0_3px_var(--focus-ring-halo),0_8px_22px_-12px_var(--primary)] aria-invalid:focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--destructive)_22%,transparent)] transition-[border-color,background-color,box-shadow] duration-200";

export function ContactForm({
  copy,
  locale,
}: {
  copy: Dictionary["contact"];
  locale: Locale;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<ProjectType | "">("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<FormStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fallbackHref, setFallbackHref] = useState<string | null>(null);

  const reduced = useMotionReduced();
  const submitting = status === "submitting";

  useEffect(() => {
    const consumeHandoff = () => {
      try {
        const raw = window.sessionStorage.getItem(ASSISTANT_HANDOFF_KEY);
        if (!raw) return;
        window.sessionStorage.removeItem(ASSISTANT_HANDOFF_KEY);
        const parsed = JSON.parse(raw) as {
          projectType?: unknown;
          message?: unknown;
        };
        if (
          typeof parsed?.message === "string" &&
          parsed.message.trim().length > 0
        ) {
          setMessage(parsed.message.slice(0, CONTACT_LIMITS.messageMax));
        }
        if (
          typeof parsed?.projectType === "string" &&
          isProjectType(parsed.projectType)
        ) {
          setProjectType(parsed.projectType);
        }
      } catch {
        // Ignore malformed or blocked sessionStorage
      }
    };

    consumeHandoff();
    window.addEventListener(ASSISTANT_HANDOFF_EVENT, consumeHandoff);
    return () => {
      window.removeEventListener(ASSISTANT_HANDOFF_EVENT, consumeHandoff);
    };
  }, []);

  function buildMailtoHref(): string {
    const typeLabel = projectType
      ? copy.projectTypes[PROJECT_TYPE_I18N_KEYS[projectType]]
      : "";
    const topicParts = [typeLabel, subject.trim()].filter(Boolean);
    const topic = topicParts.length > 0 ? topicParts.join(" · ") : site.product;
    const bodyLines = [
      `${copy.name}: ${name.trim()}`,
      `${copy.email}: ${email.trim()}`,
      ...(typeLabel ? [`${copy.projectType}: ${typeLabel}`] : []),
      "",
      message.trim(),
    ];

    return `mailto:${site.email}?subject=${encodeURIComponent(
      `[muhammednasen.com] ${topic}`
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  }

  function validateLocally(): FieldErrors {
    const nextErrors: FieldErrors = {};
    if (name.trim().length < CONTACT_LIMITS.nameMin) {
      nextErrors.name = copy.errorName;
    }
    if (!isValidEmail(email)) {
      nextErrors.email = copy.errorEmail;
    }
    const trimmedMessage = message.trim();
    if (trimmedMessage.length < CONTACT_LIMITS.messageMin) {
      nextErrors.message = copy.errorMessage;
    } else if (trimmedMessage.length > CONTACT_LIMITS.messageMax) {
      nextErrors.message = copy.errorMessageLong;
    }
    return nextErrors;
  }

  function clearFieldError(field: keyof FieldErrors) {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === "success") {
      setStatus("idle");
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const localErrors = validateLocally();
    if (Object.keys(localErrors).length > 0) {
      setFieldErrors(localErrors);
      setErrorMessage(
        localErrors.name ?? localErrors.email ?? localErrors.message ?? null
      );
      setFallbackHref(null);
      setStatus("error");
      return;
    }

    setFieldErrors({});
    setErrorMessage(null);
    setFallbackHref(null);
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          subject: subject.trim(),
          message: message.trim(),
          website,
          locale,
        }),
      });

      const data: ApiResponse = await response
        .json()
        .catch(() => ({}) as ApiResponse);

      if (response.ok && data.ok) {
        setName("");
        setEmail("");
        setProjectType("");
        setSubject("");
        setMessage("");
        setWebsite("");
        setStatus("success");
        return;
      }

      if (response.status === 503 && data.error === "not_configured") {
        const href = buildMailtoHref();
        setFallbackHref(href);
        setStatus("fallback");
        window.location.href = href;
        return;
      }

      if (response.status === 400 && data.fields) {
        const serverErrors: FieldErrors = {};
        if (data.fields.name) serverErrors.name = copy.errorName;
        if (data.fields.email) serverErrors.email = copy.errorEmail;
        if (data.fields.message === "too_long") {
          serverErrors.message = copy.errorMessageLong;
        } else if (data.fields.message) {
          serverErrors.message = copy.errorMessage;
        }
        setFieldErrors(serverErrors);
        setErrorMessage(
          serverErrors.name ??
            serverErrors.email ??
            serverErrors.message ??
            copy.errorGeneric
        );
        setStatus("error");
        return;
      }

      if (response.status === 429) {
        setFallbackHref(buildMailtoHref());
        setErrorMessage(copy.errorRateLimit);
        setStatus("error");
        return;
      }

      setFallbackHref(buildMailtoHref());
      setErrorMessage(copy.errorGeneric);
      setStatus("error");
    } catch {
      setFallbackHref(buildMailtoHref());
      setErrorMessage(copy.errorGeneric);
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-5"
      aria-busy={submitting}
      noValidate
    >
      {/* Hidden honeypot field to filter automated bots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label={copy.name}
          filled={name.trim().length > 0}
          error={fieldErrors.name}
        >
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={fieldErrors.name ? "true" : undefined}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            maxLength={CONTACT_LIMITS.nameMax}
            disabled={submitting}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            placeholder={copy.namePh}
            className={cn("min-h-[44px]", GLOW_CONTROL_CLASSES)}
          />
        </Field>
        <Field
          id="email"
          label={copy.email}
          filled={email.trim().length > 0}
          error={fieldErrors.email}
        >
          <Input
            id="email"
            name="email"
            type="email"
            required
            aria-required="true"
            aria-invalid={fieldErrors.email ? "true" : undefined}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            autoComplete="email"
            maxLength={CONTACT_LIMITS.emailMax}
            disabled={submitting}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            placeholder={copy.emailPh}
            dir="ltr"
            className={cn("min-h-[44px]", GLOW_CONTROL_CLASSES)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="projectType"
          label={copy.projectType}
          optionalLabel={copy.projectTypeOptional}
          filled={projectType.length > 0}
        >
          <div className="relative">
            <select
              id="projectType"
              name="projectType"
              disabled={submitting}
              value={projectType}
              onChange={(e) =>
                setProjectType(e.target.value as ProjectType | "")
              }
              className={cn(
                "min-h-[44px] w-full cursor-pointer appearance-none rounded-[10px] border border-input py-2 ps-3 pe-9 text-[0.93rem] text-foreground outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-surface-2 disabled:opacity-50",
                GLOW_CONTROL_CLASSES
              )}
            >
              <option value="">{copy.projectTypePh}</option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {copy.projectTypes[PROJECT_TYPE_I18N_KEYS[type]]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 end-3 size-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within/field:text-accent-text"
              aria-hidden="true"
            />
          </div>
        </Field>

        <Field
          id="subject"
          label={copy.subject}
          optionalLabel={copy.subjectOptional}
          filled={subject.trim().length > 0}
        >
          <Input
            id="subject"
            name="subject"
            maxLength={CONTACT_LIMITS.subjectMax}
            disabled={submitting}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={copy.subjectPh}
            className={cn("min-h-[44px]", GLOW_CONTROL_CLASSES)}
          />
        </Field>
      </div>

      <Field
        id="message"
        label={copy.message}
        hint={copy.messageHint}
        counter={`${message.length} / ${CONTACT_LIMITS.messageMax}`}
        filled={message.trim().length > 0}
        error={fieldErrors.message}
      >
        <Textarea
          id="message"
          name="message"
          required
          aria-required="true"
          aria-invalid={fieldErrors.message ? "true" : undefined}
          aria-describedby={
            fieldErrors.message ? "message-error message-hint" : "message-hint"
          }
          rows={6}
          maxLength={CONTACT_LIMITS.messageMax}
          disabled={submitting}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError("message");
          }}
          placeholder={copy.messagePh}
          className={cn("min-h-36", GLOW_CONTROL_CLASSES)}
        />
      </Field>

      <div aria-live="assertive" aria-atomic="true">
        <AnimatePresence mode="wait">
          {status === "error" && errorMessage ? (
            <motion.div
              key="error-banner"
              role="alert"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.28, ease: EASE_OUT_EXPO }
              }
              className="flex flex-col gap-3 rounded-[10px] border border-destructive/35 bg-destructive/10 p-4 text-sm text-destructive"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 size-4 shrink-0"
                  aria-hidden="true"
                />
                <p className="font-medium leading-relaxed">{errorMessage}</p>
              </div>
              {fallbackHref ? (
                <div>
                  <a
                    href={fallbackHref}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "w-full sm:w-auto"
                    )}
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    <span>{copy.fallbackCta}</span>
                  </a>
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success-banner"
              role="status"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.36, ease: EASE_OUT_EXPO }
              }
              className="relative overflow-hidden rounded-[12px] border border-status-border bg-status-bg p-5 text-sm text-status-text shadow-[var(--shadow-card)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-status-dot/70 to-transparent"
              />
              <div className="flex items-start gap-3.5">
                <AnimatedSuccessCheck reduced={reduced} />
                <div className="space-y-1">
                  <p className="font-heading text-[0.98rem] font-semibold">
                    {copy.sentTitle}
                  </p>
                  <p className="leading-relaxed opacity-95">{copy.sentBody}</p>
                </div>
              </div>
            </motion.div>
          ) : null}

          {status === "fallback" && fallbackHref ? (
            <motion.div
              key="fallback-banner"
              role="status"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={
                reduced
                  ? { duration: 0 }
                  : { duration: 0.32, ease: EASE_OUT_EXPO }
              }
              className="flex flex-col gap-3.5 rounded-[12px] border border-primary-border bg-primary-soft/85 p-5 text-sm text-foreground"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-primary-border bg-card text-accent-text"
                >
                  <Mail className="size-4" />
                </span>
                <div className="space-y-1">
                  <p className="font-heading font-semibold text-foreground">
                    {copy.fallbackTitle}
                  </p>
                  <p className="leading-relaxed text-muted-foreground">
                    {copy.fallbackBody}
                  </p>
                </div>
              </div>
              <div>
                <a
                  href={fallbackHref}
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" }),
                    "w-full sm:w-auto"
                  )}
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  <span>{copy.fallbackCta}</span>
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="pt-1">
        <Magnetic
          strength={0.18}
          maxOffset={6}
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="w-full sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                <span>{copy.submitting}</span>
              </>
            ) : (
              <>
                <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />
                <span>{copy.submit}</span>
              </>
            )}
          </Button>
        </Magnetic>
      </div>
    </form>
  );
}

function AnimatedSuccessCheck({ reduced }: { reduced: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-status-border bg-background/60"
    >
      <svg viewBox="0 0 28 28" fill="none" className="size-6">
        <motion.circle
          cx="14"
          cy="14"
          r="11"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.48, ease: EASE_OUT_EXPO }
          }
        />
        <motion.path
          d="M9.2 14.4L12.6 17.8L19.1 10.7"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.36, delay: 0.24, ease: EASE_OUT_EXPO }
          }
        />
      </svg>
    </span>
  );
}

function Field({
  id,
  label,
  optionalLabel,
  hint,
  counter,
  filled = false,
  error,
  children,
}: {
  id: string;
  label: string;
  optionalLabel?: string;
  hint?: string;
  counter?: string;
  filled?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group/field space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 rounded-full transition-[background-color,transform] duration-200",
              error
                ? "scale-100 bg-destructive"
                : filled
                  ? "scale-100 bg-primary/70 group-focus-within/field:scale-125 group-focus-within/field:bg-primary"
                  : "scale-75 bg-border-strong group-focus-within/field:scale-110 group-focus-within/field:bg-primary"
            )}
          />
          <Label
            htmlFor={id}
            className={cn(
              "transition-[color,transform] duration-200 motion-reduce:transform-none group-focus-within/field:-translate-y-px",
              error
                ? "text-destructive"
                : "text-foreground/90 group-focus-within/field:text-accent-text"
            )}
          >
            {label}
          </Label>
        </div>
        {optionalLabel ? (
          <span className="rounded-md bg-surface-2/80 px-1.5 py-0.5 text-[0.7rem] font-medium text-muted-foreground">
            {optionalLabel}
          </span>
        ) : null}
      </div>

      <div className="relative">
        {children}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-3 bottom-0 h-[1.5px] origin-center scale-x-0 rounded-full transition-transform duration-300 motion-reduce:transition-none group-focus-within/field:scale-x-100",
            error
              ? "bg-gradient-to-r from-transparent via-destructive to-transparent"
              : "bg-gradient-to-r from-transparent via-primary to-transparent"
          )}
        />
      </div>

      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}

      {hint || counter ? (
        <div className="flex items-center justify-between gap-3">
          {hint ? (
            <p id={`${id}-hint`} className="text-xs text-muted-foreground">
              {hint}
            </p>
          ) : (
            <span />
          )}
          {counter ? (
            <span
              dir="ltr"
              className="shrink-0 font-mono text-[0.72rem] tabular-nums text-muted-foreground/80"
            >
              {counter}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
