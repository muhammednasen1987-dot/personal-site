import type { NextRequest } from "next/server";

export const ASSISTANT_RATE_LIMITS = {
  ipShortWindowMs: 10 * 60 * 1000, // 10 minutes
  ipShortMax: 12,
  ipDayWindowMs: 24 * 60 * 60 * 1000, // 24 hours
  ipDayMax: 40,
  globalHourWindowMs: 60 * 60 * 1000, // 1 hour
  globalHourMax: 300,
  pruneThresholdIps: 500,
  maxTrackedIps: 1000,
} as const;

export type RateLimitDecision =
  | { allowed: true }
  | {
      allowed: false;
      retryAfterSec: number;
      reason: "ip_short" | "ip_day" | "global_hour";
    };

const ipHits = new Map<string, number[]>();
let globalHits: number[] = [];

export function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp.slice(0, 64);

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);

  return "unknown";
}

function pruneIpMap(now: number): void {
  const dayCutoff = now - ASSISTANT_RATE_LIMITS.ipDayWindowMs;

  for (const [key, timestamps] of ipHits) {
    const fresh = timestamps.filter((ts) => ts > dayCutoff);
    if (fresh.length === 0) {
      ipHits.delete(key);
    } else if (fresh.length !== timestamps.length) {
      ipHits.set(key, fresh);
    }
  }

  if (ipHits.size > ASSISTANT_RATE_LIMITS.maxTrackedIps) {
    const entriesByLastSeen = Array.from(ipHits.entries()).sort((a, b) => {
      const lastA = a[1][a[1].length - 1] ?? 0;
      const lastB = b[1][b[1].length - 1] ?? 0;
      return lastA - lastB;
    });
    const toRemove = ipHits.size - ASSISTANT_RATE_LIMITS.maxTrackedIps;
    for (let i = 0; i < toRemove; i++) {
      const entry = entriesByLastSeen[i];
      if (entry) {
        ipHits.delete(entry[0]);
      }
    }
  }
}

export function checkAssistantRateLimit(
  ip: string,
  now = Date.now()
): RateLimitDecision {
  const shortCutoff = now - ASSISTANT_RATE_LIMITS.ipShortWindowMs;
  const dayCutoff = now - ASSISTANT_RATE_LIMITS.ipDayWindowMs;
  const hourCutoff = now - ASSISTANT_RATE_LIMITS.globalHourWindowMs;

  if (ipHits.size > ASSISTANT_RATE_LIMITS.pruneThresholdIps) {
    pruneIpMap(now);
  }

  globalHits = globalHits.filter((ts) => ts > hourCutoff);

  const dayHits = (ipHits.get(ip) ?? []).filter((ts) => ts > dayCutoff);
  const shortHits = dayHits.filter((ts) => ts > shortCutoff);

  if (shortHits.length >= ASSISTANT_RATE_LIMITS.ipShortMax) {
    const oldest = shortHits[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + ASSISTANT_RATE_LIMITS.ipShortWindowMs - now) / 1000)
    );
    ipHits.set(ip, dayHits);
    return { allowed: false, retryAfterSec, reason: "ip_short" };
  }

  if (dayHits.length >= ASSISTANT_RATE_LIMITS.ipDayMax) {
    const oldest = dayHits[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + ASSISTANT_RATE_LIMITS.ipDayWindowMs - now) / 1000)
    );
    ipHits.set(ip, dayHits);
    return { allowed: false, retryAfterSec, reason: "ip_day" };
  }

  if (globalHits.length >= ASSISTANT_RATE_LIMITS.globalHourMax) {
    const oldest = globalHits[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil(
        (oldest + ASSISTANT_RATE_LIMITS.globalHourWindowMs - now) / 1000
      )
    );
    if (dayHits.length > 0) {
      ipHits.set(ip, dayHits);
    } else {
      ipHits.delete(ip);
    }
    return { allowed: false, retryAfterSec, reason: "global_hour" };
  }

  dayHits.push(now);
  ipHits.set(ip, dayHits);
  globalHits.push(now);

  return { allowed: true };
}
