import type { AssistantMessage } from "@/lib/assistant/types";

export const DEFAULT_ASSISTANT_MODEL = "openai/gpt-oss-20b";
export const GROQ_TIMEOUT_MS = 15_000;
export const GROQ_MAX_TOKENS = 350;
export const GROQ_MAX_HISTORY_MESSAGES = 6;
export const GROQ_OLDER_ASSISTANT_MAX_CHARS = 300;
export const MAX_429_RETRY_WAIT_MS = 6_000;

const GROQ_CHAT_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_TEMPERATURE = 0.3;
const RETRY_DELAY_MS = 250;
const MIN_RETRY_CALL_BUDGET_MS = 1_500;
const MAX_ERROR_BODY_CHARS = 2_000;

type GroqConfig = {
  apiKey: string;
  model: string;
};

export type GroqChatResult =
  | { ok: true; content: string }
  | { ok: false; status: "rate_limited" | "unavailable"; code: string };

export type GroqChatRuntime = {
  fetchImpl?: typeof fetch;
  sleepImpl?: (ms: number) => Promise<void>;
  nowImpl?: () => number;
};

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

function truncateText(text: string, maxChars: number): string {
  if (text.length <= maxChars) {
    return text;
  }
  const cut = text.slice(0, maxChars - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base =
    lastSpace >= Math.floor(maxChars * 0.6) ? cut.slice(0, lastSpace) : cut;
  return `${base.trimEnd()}…`;
}

export function prepareMessagesForGroq(
  messages: readonly AssistantMessage[]
): AssistantMessage[] {
  const recent = messages.slice(-GROQ_MAX_HISTORY_MESSAGES);

  let lastAssistantIndex = -1;
  for (let i = recent.length - 1; i >= 0; i--) {
    if (recent[i]?.role === "assistant") {
      lastAssistantIndex = i;
      break;
    }
  }

  return recent.map((message, index) => {
    if (
      message.role === "assistant" &&
      index < lastAssistantIndex &&
      message.content.length > GROQ_OLDER_ASSISTANT_MAX_CHARS
    ) {
      return {
        role: message.role,
        content: truncateText(message.content, GROQ_OLDER_ASSISTANT_MAX_CHARS),
      };
    }
    return {
      role: message.role,
      content: message.content,
    };
  });
}

const DAILY_LIMIT_RE =
  /\b(?:tpd|rpd|tokens\s+per\s+day|requests\s+per\s+day)\b/i;
const PLAIN_NUMBER_RE = /^\d+(?:\.\d+)?$/;
const UNIT_PATTERN =
  "(?:days?|d|hours?|hrs?|h|minutes?|mins?|ms|m|seconds?|secs?|s)(?![a-z])";
const DURATION_FULL_RE = new RegExp(
  `^(?:\\d+(?:\\.\\d+)?\\s*${UNIT_PATTERN}\\s*)+$`,
  "i"
);
const DURATION_PART_RE = new RegExp(
  `(\\d+(?:\\.\\d+)?)\\s*(${UNIT_PATTERN})`,
  "gi"
);
const BODY_TRY_AGAIN_RE = new RegExp(
  `try\\s+again\\s+in\\s+((?:\\d+(?:\\.\\d+)?\\s*${UNIT_PATTERN}\\s*)+)`,
  "i"
);

export function parseDurationToMs(raw: string | null | undefined): number | null {
  const trimmed = raw?.trim() ?? "";
  if (!trimmed) {
    return null;
  }

  if (PLAIN_NUMBER_RE.test(trimmed)) {
    const seconds = Number(trimmed);
    return Number.isFinite(seconds) && seconds >= 0
      ? Math.ceil(seconds * 1000)
      : null;
  }

  if (!DURATION_FULL_RE.test(trimmed)) {
    return null;
  }

  let totalMs = 0;
  for (const match of trimmed.matchAll(DURATION_PART_RE)) {
    const value = Number(match[1]);
    const unit = (match[2] ?? "").toLowerCase();
    if (!Number.isFinite(value) || value < 0) {
      return null;
    }
    if (unit === "ms") {
      totalMs += value;
    } else if (unit.startsWith("d")) {
      totalMs += value * 86_400_000;
    } else if (unit.startsWith("h")) {
      totalMs += value * 3_600_000;
    } else if (unit.startsWith("m")) {
      totalMs += value * 60_000;
    } else {
      totalMs += value * 1_000;
    }
  }

  return Math.ceil(totalMs);
}

function parseRetryAfterHeader(
  value: string | null,
  nowMs: number
): number | null {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) {
    return null;
  }
  const durationMs = parseDurationToMs(trimmed);
  if (durationMs !== null) {
    return durationMs;
  }
  const dateMs = Date.parse(trimmed);
  if (Number.isFinite(dateMs)) {
    return Math.max(0, Math.ceil(dateMs - nowMs));
  }
  return null;
}

export function parseRateLimitWaitMs(
  headers: Headers,
  bodyText: string,
  nowMs = Date.now()
): number | null {
  const snippet = bodyText.slice(0, MAX_ERROR_BODY_CHARS);
  if (DAILY_LIMIT_RE.test(snippet)) {
    return null;
  }

  const retryAfterMs = parseRetryAfterHeader(
    headers.get("retry-after"),
    nowMs
  );
  const bodyMatch = snippet.match(BODY_TRY_AGAIN_RE);
  const bodyWaitMs = bodyMatch ? parseDurationToMs(bodyMatch[1]) : null;

  if (retryAfterMs !== null || bodyWaitMs !== null) {
    const waitMs = Math.max(retryAfterMs ?? 0, bodyWaitMs ?? 0);
    return waitMs <= MAX_429_RETRY_WAIT_MS
      ? Math.min(waitMs, MAX_429_RETRY_WAIT_MS)
      : null;
  }

  const resetTokensMs = parseDurationToMs(
    headers.get("x-ratelimit-reset-tokens")
  );
  if (resetTokensMs !== null && resetTokensMs <= MAX_429_RETRY_WAIT_MS) {
    return Math.min(resetTokensMs, MAX_429_RETRY_WAIT_MS);
  }

  return null;
}

const COMPLETE_MARKER_RE =
  /\[\[\s*(?:projects?\s*:[^\]]*|contact(?:\s*:[^\]]*)?)\]\]/gi;
const DANGLING_MARKER_RE = /\[\[[^\]]*$/;
const SENTENCE_END_RE = /([.!?؟]["'”’»)\]]*)(?=\s|$)/g;

export function trimToLastFullSentence(rawText: string): string | null {
  const withoutDangling = rawText.replace(DANGLING_MARKER_RE, "").trim();
  if (!withoutDangling) {
    return null;
  }

  const markers: string[] = [];
  const prose = withoutDangling
    .replace(COMPLETE_MARKER_RE, (match) => {
      markers.push(match.trim());
      return "";
    })
    .replace(/[ \t]+\n/g, "\n")
    .trim();

  if (!prose) {
    return null;
  }

  let trimmedProse = prose;
  let lastSentenceEnd = -1;

  for (const match of prose.matchAll(SENTENCE_END_RE)) {
    const idx = match.index ?? -1;
    if (idx < 0) continue;
    const punct = match[1] ?? "";
    if (punct === ".") {
      const before = prose.slice(0, idx);
      if (/(?:^|\n)\s*\d{1,2}$/.test(before)) {
        continue;
      }
    }
    lastSentenceEnd = idx + punct.length;
  }

  if (lastSentenceEnd > 0) {
    trimmedProse = prose.slice(0, lastSentenceEnd).trim();
  } else {
    const lines = prose
      .split("\n")
      .map((line) => line.trimEnd())
      .filter((line) => line.trim().length > 0);
    if (lines.length > 1) {
      const candidate = lines.slice(0, -1).join("\n").trim();
      if (candidate && !/[:,،\-–—]$/.test(candidate)) {
        trimmedProse = candidate;
      }
    }
  }

  if (!trimmedProse) {
    return null;
  }

  return markers.length > 0
    ? `${trimmedProse}\n${markers.join("\n")}`
    : trimmedProse;
}

type ExtractedChoice = {
  content: string | null;
  finishReason: string | null;
};

function extractChoice(data: unknown): ExtractedChoice {
  if (!data || typeof data !== "object") {
    return { content: null, finishReason: null };
  }
  const choices = (data as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || choices.length === 0) {
    return { content: null, finishReason: null };
  }
  const first = choices[0];
  if (!first || typeof first !== "object") {
    return { content: null, finishReason: null };
  }
  const finishReasonRaw = (first as { finish_reason?: unknown }).finish_reason;
  const finishReason =
    typeof finishReasonRaw === "string" ? finishReasonRaw.toLowerCase() : null;

  const message = (first as { message?: unknown }).message;
  if (!message || typeof message !== "object") {
    return { content: null, finishReason };
  }
  const contentRaw = (message as { content?: unknown }).content;
  if (typeof contentRaw !== "string") {
    return { content: null, finishReason };
  }
  const trimmed = contentRaw.trim();
  return {
    content: trimmed.length > 0 ? trimmed : null,
    finishReason,
  };
}

type AttemptOutcome =
  | { kind: "ok"; content: string }
  | {
      kind: "retryable";
      code: string;
      retryDelayMs?: number;
      failStatus?: "rate_limited" | "unavailable";
    }
  | { kind: "fatal"; status: "rate_limited" | "unavailable"; code: string };

async function runSingleAttempt(
  config: GroqConfig,
  payloadJson: string,
  timeoutMs: number,
  fetchImpl: typeof fetch,
  nowImpl: () => number
): Promise<AttemptOutcome> {
  if (timeoutMs <= 0) {
    return { kind: "fatal", status: "unavailable", code: "timeout" };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(GROQ_CHAT_URL, {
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
      const bodyText = await response.text().catch(() => "");
      const waitMs = parseRateLimitWaitMs(
        response.headers,
        bodyText,
        nowImpl()
      );
      if (waitMs !== null) {
        return {
          kind: "retryable",
          code: "http_429_retry",
          retryDelayMs: waitMs,
          failStatus: "rate_limited",
        };
      }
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

    const { content, finishReason } = extractChoice(data);
    if (!content) {
      return {
        kind: "retryable",
        code: finishReason === "length" ? "length_empty" : "empty_reply",
      };
    }

    if (finishReason === "length") {
      const trimmed = trimToLastFullSentence(content);
      if (!trimmed) {
        return { kind: "retryable", code: "length_empty" };
      }
      return { kind: "ok", content: trimmed };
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

export async function callGroqChat(
  params: {
    systemPrompt: string;
    messages: readonly AssistantMessage[];
  },
  runtime: GroqChatRuntime = {}
): Promise<GroqChatResult> {
  const config = getGroqConfig();
  if (!config) {
    return { ok: false, status: "unavailable", code: "not_configured" };
  }

  const fetchImpl = runtime.fetchImpl ?? fetch;
  const sleepImpl = runtime.sleepImpl ?? sleep;
  const nowImpl = runtime.nowImpl ?? Date.now;
  const deadline = nowImpl() + GROQ_TIMEOUT_MS;

  const preparedMessages = prepareMessagesForGroq(params.messages);

  const requestBody: Record<string, unknown> = {
    model: config.model,
    messages: [
      { role: "system", content: params.systemPrompt },
      ...preparedMessages.map((message) => ({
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

  const first = await runSingleAttempt(
    config,
    payloadJson,
    deadline - nowImpl(),
    fetchImpl,
    nowImpl
  );
  if (first.kind === "ok") {
    return { ok: true, content: first.content };
  }

  if (first.kind === "fatal") {
    console.error(`[assistant] groq failed (code=${first.code})`);
    return { ok: false, status: first.status, code: first.code };
  }

  const waitMs = first.retryDelayMs ?? RETRY_DELAY_MS;
  const remainingBeforeWait = deadline - nowImpl();
  if (remainingBeforeWait - waitMs < MIN_RETRY_CALL_BUDGET_MS) {
    const status = first.failStatus ?? "unavailable";
    const code =
      status === "rate_limited" ? "http_429_budget" : `${first.code}_budget`;
    console.error(`[assistant] groq failed (code=${code})`);
    return { ok: false, status, code };
  }

  // Retry once on short-wait 429, HTTP 400 (generation failures), 5xx, or empty/length-empty reply.
  if (waitMs > 0) {
    await sleepImpl(waitMs);
  }

  const remainingAfterWait = deadline - nowImpl();
  if (remainingAfterWait <= 0) {
    const status = first.failStatus ?? "unavailable";
    console.error(`[assistant] groq failed (code=timeout)`);
    return { ok: false, status, code: "timeout" };
  }

  const second = await runSingleAttempt(
    config,
    payloadJson,
    remainingAfterWait,
    fetchImpl,
    nowImpl
  );
  if (second.kind === "ok") {
    return { ok: true, content: second.content };
  }

  const finalStatus =
    second.kind === "fatal"
      ? second.status
      : (second.failStatus ?? "unavailable");
  console.error(
    `[assistant] groq failed after retry (first=${first.code}, second=${second.code})`
  );
  return { ok: false, status: finalStatus, code: second.code };
}
