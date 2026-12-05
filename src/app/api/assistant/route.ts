import { NextResponse, type NextRequest } from "next/server";
import { callGroqChat, isAssistantConfigured } from "@/lib/assistant/groq";
import {
  buildSystemPrompt,
  getFallbackReply,
  parseAssistantOutput,
} from "@/lib/assistant/prompt";
import {
  checkAssistantRateLimit,
  getClientIp,
} from "@/lib/assistant/ratelimit";
import {
  ASSISTANT_LIMITS,
  type AssistantEnabledResponse,
  type AssistantErrorResponse,
  type AssistantMessage,
  type AssistantRequest,
  type AssistantResponse,
} from "@/lib/assistant/types";
import { isLocale } from "@/lib/i18n";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 65_536;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

function jsonResponse(
  body:
    | AssistantEnabledResponse
    | AssistantResponse
    | AssistantErrorResponse,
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

function validateRequest(rawBody: unknown): AssistantRequest | null {
  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return null;
  }

  const payload = rawBody as Record<string, unknown>;
  const locale = payload.locale;
  if (typeof locale !== "string" || !isLocale(locale)) {
    return null;
  }

  const rawMessages = payload.messages;
  if (
    !Array.isArray(rawMessages) ||
    rawMessages.length === 0 ||
    rawMessages.length > ASSISTANT_LIMITS.maxMessages
  ) {
    return null;
  }

  const messages: AssistantMessage[] = [];
  for (const item of rawMessages) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return null;
    }

    const record = item as Record<string, unknown>;
    const role = record.role;
    const content = record.content;

    if (role !== "user" && role !== "assistant") {
      return null;
    }

    if (
      typeof content !== "string" ||
      content.length > ASSISTANT_LIMITS.maxChars
    ) {
      return null;
    }

    const trimmed = content.trim();
    if (trimmed.length === 0) {
      return null;
    }

    messages.push({ role, content: trimmed });
  }

  const lastMessage = messages[messages.length - 1];
  if (!lastMessage || lastMessage.role !== "user") {
    return null;
  }

  return { locale, messages };
}

export async function GET() {
  return jsonResponse({ enabled: isAssistantConfigured() }, 200);
}

export async function POST(request: NextRequest) {
  const contentLengthRaw = request.headers.get("content-length");
  if (contentLengthRaw) {
    const contentLength = Number.parseInt(contentLengthRaw, 10);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: "invalid_request" }, 400);
    }
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ error: "invalid_request" }, 400);
  }

  const parsedRequest = validateRequest(rawBody);
  if (!parsedRequest) {
    return jsonResponse({ error: "invalid_request" }, 400);
  }

  const rateLimit = checkAssistantRateLimit(getClientIp(request));
  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        status: "rate_limited",
        reply: getFallbackReply(parsedRequest.locale, "rate_limited"),
        projects: [],
        suggestContact: true,
      },
      200,
      {
        "Retry-After": String(rateLimit.retryAfterSec),
      }
    );
  }

  if (!isAssistantConfigured()) {
    return jsonResponse(
      {
        status: "disabled",
        reply: getFallbackReply(parsedRequest.locale, "disabled"),
        projects: [],
        suggestContact: true,
      },
      200
    );
  }

  const systemPrompt = buildSystemPrompt(parsedRequest.locale);
  const groqResult = await callGroqChat({
    systemPrompt,
    messages: parsedRequest.messages,
  });

  if (!groqResult.ok) {
    return jsonResponse(
      {
        status: groqResult.status,
        reply: getFallbackReply(parsedRequest.locale, groqResult.status),
        projects: [],
        suggestContact: true,
      },
      200
    );
  }

  const output = parseAssistantOutput(groqResult.content, parsedRequest.locale);
  if (!output) {
    console.error("[assistant] empty output after parsing");
    return jsonResponse(
      {
        status: "unavailable",
        reply: getFallbackReply(parsedRequest.locale, "unavailable"),
        projects: [],
        suggestContact: true,
      },
      200
    );
  }

  return jsonResponse(
    {
      status: "ok",
      reply: output.reply,
      projects: output.projects,
      suggestContact: output.suggestContact,
    },
    200
  );
}
