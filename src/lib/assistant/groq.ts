import type { AssistantMessage } from "@/lib/assistant/types";

export const DEFAULT_ASSISTANT_MODEL = "openai/gpt-oss-20b";

const GROQ_CHAT_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_TIMEOUT_MS = 15_000;
const GROQ_TEMPERATURE = 0.3;
const GROQ_MAX_TOKENS = 550;
const RETRY_DELAY_MS = 250;

type GroqConfig = {
  apiKey: string;
  model: string;
};

export type GroqChatResult =
  | { ok: true; content: string }
  | { ok: false; status: "rate_limited" | "unavailable"; code: string };

export function isAssistantConfigured(): boolean {
  return Boolean(process.env.GROQ_API_KEY?.trim());
}

export function getGroqConfig(): GroqConfig | null {
  const apiKey = process.env.GROQ_API_KEY?.trim() ?? "";
  if (!apiKey) {
    return null;
  }
  const model = process.env.ASSISTANT_MODEL?.trim() || DEFAULT_ASSISTANT_MODEL;
  return { apiKey, model };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isGptOssModel(model: string): boolean {
  return model.toLowerCase().includes("gpt-oss");
}

type AttemptOutcome =
  | { kind: "ok"; content: string }
  | { kind: "retryable"; code: string }
  | { kind: "fatal"; status: "rate_limited" | "unavailable"; code: string };

async function runSingleAttempt(
  config: GroqConfig,
  payloadJson: string
): Promise<AttemptOutcome> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), GROQ_TIMEOUT_MS);

  try {
    const response = await fetch(GROQ_CHAT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: payloadJson,
      signal: controller.signal,
      cache: "no-store",
    });

    if (response.status === 429) {
      return { kind: "fatal", status: "rate_limited", code: "http_429" };
    }

    if (response.status === 401 || response.status === 403) {
      return {
        kind: "fatal",
        status: "unavailable",
        code: `http_${response.status}`,
      };
    }

    if (response.status === 400 || response.status >= 500) {
      return { kind: "retryable", code: `http_${response.status}` };
    }

    if (!response.ok) {
      return {
        kind: "fatal",
        status: "unavailable",
        code: `http_${response.status}`,
      };
    }

    let data: unknown;
    try {
      data = await response.json();
    } catch {
      return { kind: "retryable", code: "invalid_json" };
    }

    const content = extractMessageContent(data);
    if (!content) {
      return { kind: "retryable", code: "empty_reply" };
    }

    return { kind: "ok", content };
  } catch (err: unknown) {
    if (err instanceof Error && err.name === "AbortError") {
      return { kind: "fatal", status: "unavailable", code: "timeout" };
    }
    return { kind: "fatal", status: "unavailable", code: "network_error" };
  } finally {
    clearTimeout(timeoutId);
  }
}

function extractMessageContent(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const choices = (data as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || choices.length === 0) return null;
  const first = choices[0];
  if (!first || typeof first !== "object") return null;
  const message = (first as { message?: unknown }).message;
  if (!message || typeof message !== "object") return null;
  const content = (message as { content?: unknown }).content;
  if (typeof content !== "string") return null;
  const trimmed = content.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function callGroqChat(params: {
  systemPrompt: string;
  messages: readonly AssistantMessage[];
}): Promise<GroqChatResult> {
  const config = getGroqConfig();
  if (!config) {
    return { ok: false, status: "unavailable", code: "not_configured" };
  }

  const requestBody: Record<string, unknown> = {
    model: config.model,
    messages: [
      { role: "system", content: params.systemPrompt },
      ...params.messages.map((message) => ({
        role: message.role,
        content: message.content,
      })),
    ],
    temperature: GROQ_TEMPERATURE,
    max_tokens: GROQ_MAX_TOKENS,
  };

  if (isGptOssModel(config.model)) {
    requestBody.reasoning_effort = "low";
  }

  const payloadJson = JSON.stringify(requestBody);

  const first = await runSingleAttempt(config, payloadJson);
  if (first.kind === "ok") {
    return { ok: true, content: first.content };
  }

  if (first.kind === "fatal") {
    console.error(`[assistant] groq failed (code=${first.code})`);
    return { ok: false, status: first.status, code: first.code };
  }

  // Retry once on HTTP 400 (generation failures), 5xx, or empty/malformed reply.
  await sleep(RETRY_DELAY_MS);
  const second = await runSingleAttempt(config, payloadJson);
  if (second.kind === "ok") {
    return { ok: true, content: second.content };
  }

  const finalStatus =
    second.kind === "fatal" ? second.status : "unavailable";
  console.error(
    `[assistant] groq failed after retry (first=${first.code}, second=${second.code})`
  );
  return { ok: false, status: finalStatus, code: second.code };
}
