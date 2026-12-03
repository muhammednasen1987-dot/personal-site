export const PROJECT_TYPES = [
  "web-system",
  "website",
  "whatsapp-automation",
  "ai-tool",
  "other",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const PROJECT_TYPE_I18N_KEYS = {
  "web-system": "webSystem",
  website: "website",
  "whatsapp-automation": "whatsappAutomation",
  "ai-tool": "aiTool",
  other: "other",
} as const;

export const PROJECT_TYPE_EMAIL_LABELS: Record<ProjectType, string> = {
  "web-system": "Web system",
  website: "Website",
  "whatsapp-automation": "WhatsApp automation",
  "ai-tool": "AI tool",
  other: "Other",
};

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  emailMax: 254,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 5000,
} as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isProjectType(value: string): value is ProjectType {
  return (PROJECT_TYPES as readonly string[]).includes(value);
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > CONTACT_LIMITS.emailMax) return false;
  if (/[\r\n]/.test(trimmed)) return false;
  return EMAIL_REGEX.test(trimmed);
}
