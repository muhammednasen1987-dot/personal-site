import type { Locale } from "@/lib/i18n";

export type AssistantRole = "user" | "assistant";

export type AssistantMessage = {
  role: AssistantRole;
  content: string;
};

export type AssistantRequest = {
  locale: Locale;
  messages: AssistantMessage[];
};

export type AssistantStatus =
  | "ok"
  | "disabled"
  | "rate_limited"
  | "unavailable";

export type AssistantResponse = {
  status: AssistantStatus;
  reply: string;
  projects: string[];
  suggestContact: boolean;
};

export type AssistantEnabledResponse = {
  enabled: boolean;
};

export type AssistantErrorResponse = {
  error: "invalid_request";
};

export const ASSISTANT_LIMITS = {
  maxMessages: 10,
  maxChars: 600,
  maxProjects: 3,
} as const;
