"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { isProjectType, type ProjectType } from "@/lib/contact";
import type { Dictionary, Locale } from "@/lib/i18n";
import { getProjectBySlug } from "@/lib/projects";
import {
  ASSISTANT_API_PATH,
  ASSISTANT_HANDOFF_EVENT,
  ASSISTANT_HANDOFF_KEY,
  ASSISTANT_HISTORY_KEY,
  ASSISTANT_MAX_API_MESSAGES,
  ASSISTANT_MAX_HANDOFF_CHARS,
  ASSISTANT_MAX_HANDOFF_USER_MESSAGES,
  ASSISTANT_MAX_INPUT_CHARS,
  ASSISTANT_MAX_PROJECTS,
  ASSISTANT_MAX_STORED_MESSAGES,
  isAssistantStatus,
  type AssistantApiMessage,
  type AssistantChatMessage,
  type AssistantGetResponse,
  type AssistantHandoffPayload,
  type AssistantPostRequest,
  type AssistantPostResponse,
  type AssistantStatus,
} from "./types";

type AssistantCopy = Dictionary["assistant"];

function createMessageId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function sanitizeProjectSlugs(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const valid: string[] = [];

  for (const item of raw) {
    if (typeof item !== "string") continue;
    const slug = item.trim();
    if (!slug || seen.has(slug)) continue;
    if (getProjectBySlug(slug)) {
      seen.add(slug);
      valid.push(slug);
      if (valid.length >= ASSISTANT_MAX_PROJECTS) break;
    }
  }

  return valid;
}

function parseStoredMessages(raw: string | null): AssistantChatMessage[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const result: AssistantChatMessage[] = [];

    for (const item of parsed) {
      if (!item || typeof item !== "object") continue;
      const record = item as Record<string, unknown>;
      const role = record.role;
      const content = record.content;
      if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
        continue;
      }
      const trimmed = content.trim();
      if (!trimmed) continue;

      const id =
        typeof record.id === "string" && record.id.length > 0
          ? record.id
          : createMessageId();

      if (role === "user") {
        result.push({
          id,
          role: "user",
          content: trimmed.slice(0, ASSISTANT_MAX_INPUT_CHARS),
        });
      } else {
        const status = isAssistantStatus(record.status) ? record.status : "ok";
        const projects = sanitizeProjectSlugs(record.projects);
        const suggestContact =
          status !== "ok" ? true : Boolean(record.suggestContact);
        result.push({
          id,
          role: "assistant",
          content: trimmed,
          status,
          projects: projects.length > 0 ? projects : undefined,
          suggestContact,
        });
      }
    }

    return result.slice(-ASSISTANT_MAX_STORED_MESSAGES);
  } catch {
    return [];
  }
}

function fallbackReplyForStatus(
  status: AssistantStatus,
  copy: AssistantCopy
): string {
  if (status === "rate_limited") return copy.fallbackRateLimited;
  if (status === "disabled") return copy.fallbackDisabled;
  return copy.fallbackUnavailable;
}

function buildApiMessages(
  history: readonly AssistantChatMessage[],
  nextUserContent: string
): AssistantApiMessage[] {
  const cleanHistory: AssistantApiMessage[] = [];

  for (const message of history) {
    if (message.role === "assistant" && message.status && message.status !== "ok") {
      continue;
    }
    const content = message.content.trim().slice(0, ASSISTANT_MAX_INPUT_CHARS);
    if (!content) continue;
    cleanHistory.push({
      role: message.role,
      content,
    });
  }

  cleanHistory.push({
    role: "user",
    content: nextUserContent.trim().slice(0, ASSISTANT_MAX_INPUT_CHARS),
  });

  return cleanHistory.slice(-ASSISTANT_MAX_API_MESSAGES);
}

function inferProjectType(
  userText: string,
  recommendedSlugs?: readonly string[]
): ProjectType | undefined {
  const lower = userText.toLowerCase();
  const matches = new Set<ProjectType>();

  if (/\bwhatsapp\b|واتساب|واتس\s?أب|wa-platform/i.test(lower)) {
    matches.add("whatsapp-automation");
  }
  if (
    /\bai\b|artificial intelligence|agent|assistant|ذكاء اصطناعي|وكيل|yapay zeka|ajan/i.test(
      lower
    )
  ) {
    matches.add("ai-tool");
  }
  if (
    /clinic|dashboard|portal|store|ecommerce|e-commerce|tabib|vitrin|عيادة|طبيب|متجر|فيترين|لوحة|نظام|منصة|klinik|mağaza|sistem|panel/i.test(
      lower
    )
  ) {
    matches.add("web-system");
  }
  if (
    /website|landing page|portfolio site|موقع تعريفي|صفحة هبوط|web sitesi|açılış sayfası/i.test(
      lower
    )
  ) {
    matches.add("website");
  }

  if (matches.size === 1) {
    const [only] = matches;
    return isProjectType(only) ? only : undefined;
  }

  if (
    matches.size === 0 &&
    recommendedSlugs &&
    recommendedSlugs.length === 1 &&
    recommendedSlugs[0] === "wa-platform"
  ) {
    return "whatsapp-automation";
  }

  return undefined;
}

export function buildContactHandoffPayload(
  messages: readonly AssistantChatMessage[],
  recommendedSlugs?: readonly string[]
): AssistantHandoffPayload {
  const userMessages = messages
    .filter((m) => m.role === "user")
    .map((m) => m.content.trim())
    .filter((text) => text.length > 0)
    .slice(-ASSISTANT_MAX_HANDOFF_USER_MESSAGES);

  const joined = userMessages.join("\n");
  const message =
    joined.length > ASSISTANT_MAX_HANDOFF_CHARS
      ? `${joined.slice(0, ASSISTANT_MAX_HANDOFF_CHARS - 1).trimEnd()}…`
      : joined;

  const projectType = inferProjectType(joined, recommendedSlugs);

  return projectType ? { projectType, message } : { message };
}

export function saveContactHandoff(payload: AssistantHandoffPayload): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      ASSISTANT_HANDOFF_KEY,
      JSON.stringify(payload)
    );
    window.dispatchEvent(new Event(ASSISTANT_HANDOFF_EVENT));
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

export function useAssistant({
  locale,
  copy,
}: {
  locale: Locale;
  copy: AssistantCopy;
}) {
  const [enabled, setEnabled] = useState(false);
  const [messages, setMessages] = useState<AssistantChatMessage[]>([]);
  const [sending, setSending] = useState(false);

  const hydratedRef = useRef(false);
  const sendingRef = useRef(false);
  const messagesRef = useRef<AssistantChatMessage[]>([]);
  const requestControllerRef = useRef<AbortController | null>(null);

  messagesRef.current = messages;

  // Check GET /api/assistant once after hydration; keep hidden on error or disabled
  useEffect(() => {
    const controller = new AbortController();

    async function checkAvailability() {
      try {
        const response = await fetch(ASSISTANT_API_PATH, {
          method: "GET",
          cache: "no-store",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data = (await response.json()) as Partial<AssistantGetResponse>;
        if (!controller.signal.aborted && data?.enabled === true) {
          setEnabled(true);
        }
      } catch {
        // Stay hidden on network, abort, or JSON parse failure
      }
    }

    void checkAvailability();

    return () => {
      controller.abort();
    };
  }, []);

  // Persist conversation for this browser tab (declared before restore so mount doesn't clear stored history)
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      if (messages.length === 0) {
        window.sessionStorage.removeItem(ASSISTANT_HISTORY_KEY);
      } else {
        window.sessionStorage.setItem(
          ASSISTANT_HISTORY_KEY,
          JSON.stringify(messages.slice(-ASSISTANT_MAX_STORED_MESSAGES))
        );
      }
    } catch {
      // Ignore quota or privacy-mode storage errors
    }
  }, [messages]);

  // Restore session conversation after hydration
  useEffect(() => {
    try {
      const stored = parseStoredMessages(
        window.sessionStorage.getItem(ASSISTANT_HISTORY_KEY)
      );
      if (stored.length > 0) {
        setMessages(stored);
      }
    } catch {
      // Ignore blocked sessionStorage
    } finally {
      hydratedRef.current = true;
    }

    return () => {
      hydratedRef.current = false;
    };
  }, []);

  // Abort any pending POST on unmount
  useEffect(() => {
    return () => {
      requestControllerRef.current?.abort();
    };
  }, []);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const content = rawText.trim().slice(0, ASSISTANT_MAX_INPUT_CHARS);
      if (!content || sendingRef.current) return;

      const userMessage: AssistantChatMessage = {
        id: createMessageId(),
        role: "user",
        content,
      };

      const apiMessages = buildApiMessages(messagesRef.current, content);

      sendingRef.current = true;
      setSending(true);
      setMessages((prev) =>
        [...prev, userMessage].slice(-ASSISTANT_MAX_STORED_MESSAGES)
      );

      requestControllerRef.current?.abort();
      const controller = new AbortController();
      requestControllerRef.current = controller;

      const payload: AssistantPostRequest = {
        locale,
        messages: apiMessages,
      };

      try {
        const response = await fetch(ASSISTANT_API_PATH, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        let assistantMessage: AssistantChatMessage;

        if (response.ok) {
          const data = (await response
            .json()
            .catch(() => null)) as Partial<AssistantPostResponse> | null;

          if (data && isAssistantStatus(data.status)) {
            const status = data.status;
            const replyText =
              typeof data.reply === "string" && data.reply.trim().length > 0
                ? data.reply.trim()
                : fallbackReplyForStatus(status, copy);
            const projects =
              status === "ok" ? sanitizeProjectSlugs(data.projects) : [];
            const suggestContact =
              status !== "ok" ? true : Boolean(data.suggestContact);

            assistantMessage = {
              id: createMessageId(),
              role: "assistant",
              content: replyText,
              status,
              projects: projects.length > 0 ? projects : undefined,
              suggestContact,
            };
          } else {
            assistantMessage = {
              id: createMessageId(),
              role: "assistant",
              content: copy.fallbackUnavailable,
              status: "unavailable",
              suggestContact: true,
            };
          }
        } else if (response.status === 429) {
          assistantMessage = {
            id: createMessageId(),
            role: "assistant",
            content: copy.fallbackRateLimited,
            status: "rate_limited",
            suggestContact: true,
          };
        } else {
          assistantMessage = {
            id: createMessageId(),
            role: "assistant",
            content: copy.fallbackUnavailable,
            status: "unavailable",
            suggestContact: true,
          };
        }

        if (!controller.signal.aborted) {
          setMessages((prev) =>
            [...prev, assistantMessage].slice(-ASSISTANT_MAX_STORED_MESSAGES)
          );
        }
      } catch {
        if (controller.signal.aborted) return;
        const fallbackMessage: AssistantChatMessage = {
          id: createMessageId(),
          role: "assistant",
          content: copy.fallbackUnavailable,
          status: "unavailable",
          suggestContact: true,
        };
        setMessages((prev) =>
          [...prev, fallbackMessage].slice(-ASSISTANT_MAX_STORED_MESSAGES)
        );
      } finally {
        if (requestControllerRef.current === controller) {
          requestControllerRef.current = null;
          sendingRef.current = false;
          setSending(false);
        }
      }
    },
    [copy, locale]
  );

  const resetChat = useCallback(() => {
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    sendingRef.current = false;
    setSending(false);
    setMessages([]);
    try {
      window.sessionStorage.removeItem(ASSISTANT_HISTORY_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    enabled,
    messages,
    sending,
    sendMessage,
    resetChat,
  };
}
