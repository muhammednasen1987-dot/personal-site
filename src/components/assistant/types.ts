import type { Locale } from "@/lib/i18n";

export type AssistantRole = "user" | "assistant";

export type AssistantStatus =
  | "ok"
  | "disabled"
  | "rate_limited"
  | "unavailable";

export type AssistantApiMessage = {
  role: AssistantRole;
  content: string;
};

export type AssistantGetResponse = {
  enabled: boolean;
};

export type AssistantPostRequest = {
  locale: Locale;
  messages: AssistantApiMessage[];
};

export type AssistantPostResponse = {
  status: AssistantStatus;
  reply: string;
  projects: string[];
  suggestContact: boolean;
};

export type AssistantErrorResponse = {
  error: "invalid_request";
};

export type AssistantHandoffPayload = {
  projectType?: string;
  message: string;
};

export type AssistantChatMessage = {
  id: string;
  role: AssistantRole;
  content: string;
  status?: AssistantStatus;
  projects?: string[];
  suggestContact?: boolean;
};

export const ASSISTANT_API_PATH = "/api/assistant";
export const ASSISTANT_HANDOFF_KEY = "ma:assistant-handoff";
export const ASSISTANT_HANDOFF_EVENT = "ma:assistant-handoff";
export const ASSISTANT_HISTORY_KEY = "ma:assistant-history";

export const ASSISTANT_MAX_INPUT_CHARS = 600;
export const ASSISTANT_MAX_API_MESSAGES = 10;
export const ASSISTANT_MAX_STORED_MESSAGES = 30;
export const ASSISTANT_MAX_PROJECTS = 3;
export const ASSISTANT_MAX_HANDOFF_USER_MESSAGES = 3;
export const ASSISTANT_MAX_HANDOFF_CHARS = 800;

const VALID_STATUSES: ReadonlySet<string> = new Set<AssistantStatus>([
  "ok",
  "disabled",
  "rate_limited",
  "unavailable",
]);

export function isAssistantStatus(value: unknown): value is AssistantStatus {
  return typeof value === "string" && VALID_STATUSES.has(value);
}
