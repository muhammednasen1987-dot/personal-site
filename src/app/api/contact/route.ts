import { NextResponse, type NextRequest } from "next/server";
import nodemailer from "nodemailer";
import {
  CONTACT_LIMITS,
  isProjectType,
  isValidEmail,
  PROJECT_TYPE_EMAIL_LABELS,
  sanitizeHeaderValue,
  type ProjectType,
} from "@/lib/contact";
import { isLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_PRUNE_THRESHOLD = 500;

const ipHits = new Map<string, number[]>();

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(body, {
    status,
    headers: {
      ...NO_STORE_HEADERS,
      ...extraHeaders,
    },
  });
}

function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

function checkRateLimit(ip: string): { allowed: true } | { allowed: false; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (ipHits.size > RATE_LIMIT_PRUNE_THRESHOLD) {
    for (const [key, timestamps] of ipHits) {
      const fresh = timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) {
        ipHits.delete(key);
      } else {
        ipHits.set(key, fresh);
      }
    }
  }

  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    ipHits.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return { allowed: true };
}

type SmtpConfig = {
  host: string;
  port: number;
  user: string;
  pass: string;
  to: string;
};

function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim() ?? "";
  const portRaw = process.env.SMTP_PORT?.trim() ?? "";
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASS ?? "";

  if (!host || !portRaw || !user || !pass) {
    return null;
  }

  const port = Number.parseInt(portRaw, 10);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }

  const toCandidate = process.env.CONTACT_TO?.trim() ?? "";
  const to = toCandidate && isValidEmail(toCandidate) ? toCandidate : site.email;

  return { host, port, user, pass, to };
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ error: "invalid_payload" }, 400);
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return jsonResponse({ error: "invalid_payload" }, 400);
  }

  const payload = rawBody as Record<string, unknown>;

  // Hidden honeypot field: silently drop bot submissions with HTTP 200.
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  const rateLimit = checkRateLimit(getClientIp(request));
  if (!rateLimit.allowed) {
    return jsonResponse({ error: "rate_limited" }, 429, {
      "Retry-After": String(rateLimit.retryAfterSec),
    });
  }

  const fields: Record<string, string> = {};

  const rawName = typeof payload.name === "string" ? sanitizeHeaderValue(payload.name) : "";
  if (rawName.length < CONTACT_LIMITS.nameMin) {
    fields.name = "too_short";
  } else if (rawName.length > CONTACT_LIMITS.nameMax) {
    fields.name = "too_long";
  }

  const rawEmail = typeof payload.email === "string" ? payload.email.trim() : "";
  if (!isValidEmail(rawEmail)) {
    fields.email = "invalid";
  }

  const rawProjectType =
    typeof payload.projectType === "string" ? payload.projectType.trim() : "";
  let projectType: ProjectType | null = null;
  if (rawProjectType) {
    if (isProjectType(rawProjectType)) {
      projectType = rawProjectType;
    } else {
      fields.projectType = "invalid";
    }
  }

  const rawSubject =
    typeof payload.subject === "string" ? sanitizeHeaderValue(payload.subject) : "";
  if (rawSubject.length > CONTACT_LIMITS.subjectMax) {
    fields.subject = "too_long";
  }

  const rawMessage = typeof payload.message === "string" ? payload.message.trim() : "";
  if (rawMessage.length < CONTACT_LIMITS.messageMin) {
    fields.message = "too_short";
  } else if (rawMessage.length > CONTACT_LIMITS.messageMax) {
    fields.message = "too_long";
  }

  if (Object.keys(fields).length > 0) {
    return jsonResponse({ error: "validation_error", fields }, 400);
  }

  const smtp = getSmtpConfig();
  if (!smtp) {
    return jsonResponse({ error: "not_configured" }, 503);
  }

  const cleanLocale =
    typeof payload.locale === "string" && isLocale(payload.locale)
      ? payload.locale
      : null;

  const projectTypeLabel = projectType ? PROJECT_TYPE_EMAIL_LABELS[projectType] : null;
  const topic = rawSubject || projectTypeLabel || "New contact message";
  const mailSubject = sanitizeHeaderValue(`[muhammednasen.com] ${topic}`);
  const fromAddress = isValidEmail(smtp.user)
    ? `"${site.nameEn}" <${smtp.user}>`
    : site.email;

  const textLines = [
    `Name: ${rawName}`,
    `Email: ${rawEmail}`,
    ...(projectTypeLabel ? [`Project type: ${projectTypeLabel}`] : []),
    ...(rawSubject ? [`Subject: ${rawSubject}`] : []),
    ...(cleanLocale ? [`Locale: ${cleanLocale}`] : []),
    "",
    "Message:",
    rawMessage,
  ];

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.port === 465,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    await transporter.sendMail({
      from: fromAddress,
      to: smtp.to,
      replyTo: sanitizeHeaderValue(rawEmail),
      subject: mailSubject,
      text: textLines.join("\n"),
    });

    return jsonResponse({ ok: true }, 200);
  } catch (err: unknown) {
    const errorCode =
      err instanceof Error && "code" in err
        ? String((err as { code?: unknown }).code ?? "unknown")
        : "unknown";
    console.error(`[contact] SMTP delivery failed (code=${errorCode})`);
    return jsonResponse({ error: "send_failed" }, 502);
  }
}
