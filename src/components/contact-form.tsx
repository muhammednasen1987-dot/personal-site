"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_LIMITS,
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

  const submitting = status === "submitting";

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
        <Field id="name" label={copy.name} error={fieldErrors.name}>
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
          />
        </Field>
        <Field id="email" label={copy.email} error={fieldErrors.email}>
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
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="projectType"
          label={copy.projectType}
          optionalLabel={copy.projectTypeOptional}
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
              className="min-h-[42px] w-full cursor-pointer appearance-none rounded-[10px] border border-input bg-background py-2 ps-3 pe-9 text-[0.93rem] text-foreground transition-[border-color,box-shadow] duration-150 outline-none focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/25 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-surface-2 disabled:opacity-50"
            >
              <option value="">{copy.projectTypePh}</option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {copy.projectTypes[PROJECT_TYPE_I18N_KEYS[type]]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 end-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        </Field>

        <Field
          id="subject"
          label={copy.subject}
          optionalLabel={copy.subjectOptional}
        >
          <Input
            id="subject"
            name="subject"
            maxLength={CONTACT_LIMITS.subjectMax}
            disabled={submitting}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={copy.subjectPh}
          />
        </Field>
      </div>

      <Field
        id="message"
        label={copy.message}
        hint={copy.messageHint}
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
          className="min-h-36"
        />
      </Field>

      <div aria-live="assertive" aria-atomic="true">
        {status === "error" && errorMessage ? (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-[10px] border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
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
          </div>
        ) : null}
      </div>

      <div aria-live="polite" aria-atomic="true">
        {status === "success" ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-[10px] border border-status-border bg-status-bg p-4 text-sm text-status-text"
          >
            <CheckCircle2
              className="mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-semibold">{copy.sentTitle}</p>
              <p className="leading-relaxed opacity-95">{copy.sentBody}</p>
            </div>
          </div>
        ) : null}

        {status === "fallback" && fallbackHref ? (
          <div
            role="status"
            className="flex flex-col gap-3.5 rounded-[10px] border border-primary-border bg-primary-soft p-4 text-sm text-foreground"
          >
            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 size-5 shrink-0 text-accent-text"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-semibold text-foreground">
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
          </div>
        ) : null}
      </div>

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
    </form>
  );
}

function Field({
  id,
  label,
  optionalLabel,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  optionalLabel?: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <Label htmlFor={id}>{label}</Label>
        {optionalLabel ? (
          <span className="text-xs font-normal text-muted-foreground">
            {optionalLabel}
          </span>
        ) : null}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}
      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
