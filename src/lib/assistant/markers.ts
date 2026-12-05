import { VALID_PROJECT_SLUGS } from "@/lib/assistant/knowledge";
import { ASSISTANT_LIMITS } from "@/lib/assistant/types";

const MAX_MARKER_INNER_CHARS = 200;

export const BOUNDED_DOUBLE_BRACKET_PATTERN = `\\[\\[[^\\[\\]\\r\\n]{0,${MAX_MARKER_INNER_CHARS}}\\]\\]`;

export type ExtractedAssistantMarkers = {
  text: string;
  projects: string[];
  suggestContact: boolean;
};

const VALID_SLUG_LIST: readonly string[] = Array.from(VALID_PROJECT_SLUGS);
const BOOLEAN_PREFIX_TARGETS = ["true", "false", "yes", "no"] as const;
const MARKER_KEYWORD_PREFIX_TARGETS = ["projects", "contact"] as const;

const SLUG_TOKEN_CLEAN_RE = /^['"`(]+|['"`).]+$/g;
const SENTENCE_PUNCT_RE = /[.!?؟]/;

const COMPLETE_CONTACT_RE =
  /\[\[[ \t]*contact(?:[ \t]*:[ \t]*([^\s[\]\r\n]{0,20}))?[ \t]*\]\]/iy;
const COMPLETE_PROJECTS_RE = new RegExp(
  `\\[\\[[ \\t]*projects?(?:[ \\t]*:([^\\[\\]\\r\\n]{0,${MAX_MARKER_INNER_CHARS}})|[ \\t]*)\\]\\]`,
  "iy"
);

const MALFORMED_PROJECTS_HEAD_RE =
  /\[\[[ \t]*projects?(?![A-Za-z0-9_-])[ \t]*:?/iy;
const MALFORMED_CONTACT_HEAD_RE = /\[\[[ \t]*contact(?![A-Za-z0-9_-])/iy;
const MALFORMED_CONTACT_VALUE_RE =
  /[ \t]*:[ \t]*(true|false|yes|no|1|0)(?![A-Za-z0-9_-])/iy;
const MALFORMED_CONTACT_COLON_RE = /[ \t]*:/y;
const MALFORMED_CONTACT_TRUNC_BOOL_EOF_RE = /[ \t]*:[ \t]*([a-z]+)[ \t]*$/iy;
const MALFORMED_CLOSE_RE = /[ \t]*(?:[,;|][ \t]*)?\)?\]\]?/y;
const MALFORMED_TRAILING_SEP_EOF_RE = /[ \t]*[,;|][ \t]*$/y;
const EOF_TAIL_AFTER_TRUNC_SLUG_RE = /[ \t]*(?:\)?\]\]?)?[ \t]*$/y;
const TRUNCATED_MARKER_EOF_RE = /\[\[[ \t]*([a-z]*)[ \t]*$/iy;

const SINGLE_PROJECTS_RE = new RegExp(
  `\\[[ \\t]*projects?(?:[ \\t]*:([^\\[\\]\\r\\n]{0,${MAX_MARKER_INNER_CHARS}})|[ \\t]*)\\]\\]?(?!\\()`,
  "iy"
);
const SINGLE_CONTACT_RE =
  /\[[ \t]*contact(?:[ \t]*:[ \t]*([^\s[\]\r\n]{0,20}))?[ \t]*\]\]?(?!\()/iy;

const HORIZONTAL_SPACE_RE = /[ \t]*/y;
const NEXT_SLUG_SEP_RE = /[ \t]*[,;|][ \t]*|[ \t]+/y;
const SLUG_WORD_RE = new RegExp("[\\p{L}\\p{N}_-]+", "yu");

const UNAMBIGUOUS_OPENING_PUNCT_RE = /[«“‘[{(]$/;
const UNAMBIGUOUS_CLOSING_PUNCT_RE = /^[.,!?;:،؛؟»”’\]})]/;
const WORD_CHAR_END_RE = new RegExp("[\\p{L}\\p{N}]$", "u");
const WORD_CHAR_START_RE = new RegExp("^[\\p{L}\\p{N}]", "u");

function matchAt(re: RegExp, input: string, index: number): RegExpExecArray | null {
  re.lastIndex = index;
  return re.exec(input);
}

function normalizeSlugCandidate(token: string): string {
  return token.trim().toLowerCase().replace(SLUG_TOKEN_CLEAN_RE, "");
}

function isValidSlugPrefix(token: string): boolean {
  if (!token) {
    return false;
  }
  return VALID_SLUG_LIST.some((slug) => slug.startsWith(token));
}

function isBooleanPrefix(token: string): boolean {
  if (!token) {
    return false;
  }
  return BOOLEAN_PREFIX_TARGETS.some((target) => target.startsWith(token));
}

function isMarkerKeywordPrefix(token: string): boolean {
  if (!token) {
    return true;
  }
  return MARKER_KEYWORD_PREFIX_TARGETS.some((target) =>
    target.startsWith(token)
  );
}

function isPositiveContactValue(rawValue: string | undefined): boolean {
  const value = (rawValue ?? "").trim().toLowerCase();
  return !value || value === "true" || value === "yes" || value === "1";
}

function isCompleteProjectsBody(rawBody: string): boolean {
  const trimmed = rawBody.trim();
  if (!trimmed) {
    return true;
  }

  const segments = trimmed
    .split(/[,;|]+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (segments.length === 0) {
    return true;
  }

  let hasInvalidMultiWordSegment = false;
  let hasValidSlug = false;

  for (const segment of segments) {
    const words = segment.split(/\s+/).filter(Boolean);
    let allValidInSegment = true;
    for (const word of words) {
      if (VALID_PROJECT_SLUGS.has(normalizeSlugCandidate(word))) {
        hasValidSlug = true;
      } else {
        allValidInSegment = false;
      }
    }
    if (words.length > 1 && !allValidInSegment) {
      hasInvalidMultiWordSegment = true;
    }
  }

  if (!hasInvalidMultiWordSegment) {
    return true;
  }

  if (hasValidSlug) {
    return false;
  }

  const allWords = trimmed.split(/\s+/).filter(Boolean);
  return allWords.length <= 4 && !SENTENCE_PUNCT_RE.test(trimmed);
}

function matchLeadingSlugToken(
  input: string,
  cursor: number,
  isFirst: boolean
): { normalized: string; end: number } | null {
  let pos = cursor;
  if (isFirst) {
    const ws = matchAt(HORIZONTAL_SPACE_RE, input, pos);
    pos = ws ? pos + ws[0].length : pos;
  } else {
    const sep = matchAt(NEXT_SLUG_SEP_RE, input, pos);
    if (!sep) {
      return null;
    }
    pos += sep[0].length;
  }

  let expectedClose: string | null = null;
  const openChar = input[pos];
  if (
    openChar === "'" ||
    openChar === '"' ||
    openChar === "`" ||
    openChar === "("
  ) {
    expectedClose = openChar === "(" ? ")" : openChar;
    pos++;
  }

  const wordMatch = matchAt(SLUG_WORD_RE, input, pos);
  if (!wordMatch) {
    return null;
  }

  let tokenEnd = pos + wordMatch[0].length;
  if (expectedClose !== null) {
    if (input[tokenEnd] !== expectedClose) {
      return null;
    }
    tokenEnd++;
  }

  return {
    normalized: wordMatch[0].toLowerCase(),
    end: tokenEnd,
  };
}

function spliceOutMarker(
  out: string,
  input: string,
  markerEnd: number
): { out: string; nextIndex: number } {
  const beforeTrimmed = out.replace(/[ \t]+$/, "");
  const hadSpaceBefore = beforeTrimmed.length < out.length;
  const atLineStart =
    beforeTrimmed.length === 0 ||
    beforeTrimmed.endsWith("\n") ||
    beforeTrimmed.endsWith("\r");

  let afterWsEnd = markerEnd;
  while (input[afterWsEnd] === " " || input[afterWsEnd] === "\t") {
    afterWsEnd++;
  }
  const hadSpaceAfter = afterWsEnd > markerEnd;
  const nextChar = input[afterWsEnd];
  const atLineEnd =
    nextChar === undefined || nextChar === "\n" || nextChar === "\r";

  if (atLineStart && atLineEnd) {
    let nextIndex = afterWsEnd;
    if (nextChar === "\r" && input[afterWsEnd + 1] === "\n") {
      nextIndex = afterWsEnd + 2;
    } else if (nextChar === "\n" || nextChar === "\r") {
      nextIndex = afterWsEnd + 1;
    }
    return { out: beforeTrimmed, nextIndex };
  }

  if (atLineStart) {
    return { out: beforeTrimmed, nextIndex: afterWsEnd };
  }

  if (atLineEnd) {
    return { out: beforeTrimmed, nextIndex: afterWsEnd };
  }

  const restSample = input.slice(afterWsEnd, afterWsEnd + 4);
  const suppressSpace =
    UNAMBIGUOUS_OPENING_PUNCT_RE.test(beforeTrimmed) ||
    UNAMBIGUOUS_CLOSING_PUNCT_RE.test(restSample);
  const needsSpace =
    !suppressSpace &&
    (hadSpaceBefore ||
      hadSpaceAfter ||
      (WORD_CHAR_END_RE.test(beforeTrimmed) &&
        WORD_CHAR_START_RE.test(restSample)));

  return {
    out: needsSpace ? `${beforeTrimmed} ` : beforeTrimmed,
    nextIndex: afterWsEnd,
  };
}

export function extractAssistantMarkers(
  rawText: string
): ExtractedAssistantMarkers {
  const projects: string[] = [];
  const seenSlugs = new Set<string>();
  let suggestContact = false;

  const addProject = (slug: string) => {
    if (
      slug &&
      VALID_PROJECT_SLUGS.has(slug) &&
      !seenSlugs.has(slug) &&
      projects.length < ASSISTANT_LIMITS.maxProjects
    ) {
      seenSlugs.add(slug);
      projects.push(slug);
    }
  };

  const addProjectsFromBody = (rawBody: string | undefined) => {
    if (!rawBody) {
      return;
    }
    const candidates = rawBody.split(/[,\s;|]+/);
    for (const candidate of candidates) {
      const cleaned = normalizeSlugCandidate(candidate);
      if (cleaned) {
        addProject(cleaned);
      }
    }
  };

  let out = "";
  let i = 0;
  const len = rawText.length;

  while (i < len) {
    const ch = rawText[i];

    if (ch === "[" && rawText[i + 1] === "[") {
      // Extra leading "[" before "[[" (e.g. "[[[projects: tabib]]")
      if (rawText[i + 2] === "[") {
        const spliced = spliceOutMarker(out, rawText, i + 1);
        out = spliced.out;
        i = spliced.nextIndex;
        continue;
      }

      // 1. Complete double-bracket contact marker
      const completeContact = matchAt(COMPLETE_CONTACT_RE, rawText, i);
      if (completeContact) {
        if (isPositiveContactValue(completeContact[1])) {
          suggestContact = true;
        }
        const spliced = spliceOutMarker(
          out,
          rawText,
          i + completeContact[0].length
        );
        out = spliced.out;
        i = spliced.nextIndex;
        continue;
      }

      // 2. Complete double-bracket projects marker (bounded and non-prose)
      const completeProjects = matchAt(COMPLETE_PROJECTS_RE, rawText, i);
      if (completeProjects && isCompleteProjectsBody(completeProjects[1] ?? "")) {
        addProjectsFromBody(completeProjects[1]);
        const spliced = spliceOutMarker(
          out,
          rawText,
          i + completeProjects[0].length
        );
        out = spliced.out;
        i = spliced.nextIndex;
        continue;
      }

      // 3. Malformed double-bracket projects head ("[[projects: ...", unclosed / single "]" / ")]" / EOL)
      const malformedProjectsHead = matchAt(
        MALFORMED_PROJECTS_HEAD_RE,
        rawText,
        i
      );
      if (malformedProjectsHead) {
        let cursor = i + malformedProjectsHead[0].length;
        let consumedCount = 0;

        while (true) {
          const token = matchLeadingSlugToken(
            rawText,
            cursor,
            consumedCount === 0
          );
          if (!token) {
            break;
          }
          if (VALID_PROJECT_SLUGS.has(token.normalized)) {
            addProject(token.normalized);
            cursor = token.end;
            consumedCount++;
            continue;
          }
          if (
            isValidSlugPrefix(token.normalized) &&
            matchAt(EOF_TAIL_AFTER_TRUNC_SLUG_RE, rawText, token.end)
          ) {
            cursor = len;
          }
          break;
        }

        const closeMatch = matchAt(MALFORMED_CLOSE_RE, rawText, cursor);
        if (closeMatch) {
          cursor += closeMatch[0].length;
        } else if (matchAt(MALFORMED_TRAILING_SEP_EOF_RE, rawText, cursor)) {
          cursor = len;
        }

        const spliced = spliceOutMarker(out, rawText, cursor);
        out = spliced.out;
        i = spliced.nextIndex;
        continue;
      }

      // 4. Malformed double-bracket contact head ("[[contact", unclosed / single "]" / ")]" / EOL)
      const malformedContactHead = matchAt(
        MALFORMED_CONTACT_HEAD_RE,
        rawText,
        i
      );
      if (malformedContactHead) {
        let cursor = i + malformedContactHead[0].length;
        const boolVal = matchAt(MALFORMED_CONTACT_VALUE_RE, rawText, cursor);
        if (boolVal) {
          if (isPositiveContactValue(boolVal[1])) {
            suggestContact = true;
          }
          cursor += boolVal[0].length;
          const closeMatch = matchAt(MALFORMED_CLOSE_RE, rawText, cursor);
          if (closeMatch) {
            cursor += closeMatch[0].length;
          }
        } else {
          const truncBool = matchAt(
            MALFORMED_CONTACT_TRUNC_BOOL_EOF_RE,
            rawText,
            cursor
          );
          if (truncBool && isBooleanPrefix((truncBool[1] ?? "").toLowerCase())) {
            cursor = len;
          } else {
            const colonMatch = matchAt(
              MALFORMED_CONTACT_COLON_RE,
              rawText,
              cursor
            );
            if (colonMatch) {
              cursor += colonMatch[0].length;
            }
            const closeMatch = matchAt(MALFORMED_CLOSE_RE, rawText, cursor);
            if (closeMatch) {
              cursor += closeMatch[0].length;
            }
            suggestContact = true;
          }
        }

        const spliced = spliceOutMarker(out, rawText, cursor);
        out = spliced.out;
        i = spliced.nextIndex;
        continue;
      }

      // 5. Truncated marker keyword prefix at EOF (e.g. "[[", "[[pro", "[[con")
      const truncMarker = matchAt(TRUNCATED_MARKER_EOF_RE, rawText, i);
      if (
        truncMarker &&
        isMarkerKeywordPrefix((truncMarker[1] ?? "").toLowerCase())
      ) {
        const spliced = spliceOutMarker(out, rawText, len);
        out = spliced.out;
        i = spliced.nextIndex;
        continue;
      }

      // 6. Leftover "[[" debris — drop only "[[" and keep following prose
      const spliced = spliceOutMarker(out, rawText, i + 2);
      out = spliced.out;
      i = spliced.nextIndex;
      continue;
    }

    // Single-bracket marker variants: [projects: ...], [project: ...], [contact]
    if (ch === "[") {
      const singleContact = matchAt(SINGLE_CONTACT_RE, rawText, i);
      if (singleContact) {
        if (isPositiveContactValue(singleContact[1])) {
          suggestContact = true;
        }
        const spliced = spliceOutMarker(
          out,
          rawText,
          i + singleContact[0].length
        );
        out = spliced.out;
        i = spliced.nextIndex;
        continue;
      }

      const singleProjects = matchAt(SINGLE_PROJECTS_RE, rawText, i);
      if (singleProjects && isCompleteProjectsBody(singleProjects[1] ?? "")) {
        addProjectsFromBody(singleProjects[1]);
        const spliced = spliceOutMarker(
          out,
          rawText,
          i + singleProjects[0].length
        );
        out = spliced.out;
        i = spliced.nextIndex;
        continue;
      }
    }

    // Leftover "]]" debris — drop only "]]"
    if (ch === "]" && rawText[i + 1] === "]") {
      const spliced = spliceOutMarker(out, rawText, i + 2);
      out = spliced.out;
      i = spliced.nextIndex;
      continue;
    }

    out += ch;
    i++;
  }

  return {
    text: out,
    projects,
    suggestContact,
  };
}

export function formatCanonicalMarkers(
  projects: readonly string[],
  suggestContact: boolean
): string[] {
  const markers: string[] = [];
  if (projects.length > 0) {
    markers.push(`[[projects: ${projects.join(", ")}]]`);
  }
  if (suggestContact) {
    markers.push("[[contact]]");
  }
  return markers;
}
