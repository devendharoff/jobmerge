/**
 * src/utils/rateLimiter.ts
 * Enterprise Sliding-Window Rate Limiter for Next.js Edge & Node.js Runtimes
 */

export interface RateLimitOptions {
  windowMs: number;       // Window size in milliseconds
  max: number;            // Max allowed requests within the window
  cost?: number;          // Cost of the request (default: 1)
}

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  resetSeconds: number;
  retryAfterSeconds: number;
}

// In-memory sliding-window store with timestamp logs
interface WindowRecord {
  timestamps: number[];
  lastSeen: number;
}

const windowStore = new Map<string, WindowRecord>();

// Predefined rate limiting profiles
export const RATE_LIMIT_PROFILES = {
  // General API endpoints: 120 req / 60s
  api: { windowMs: 60 * 1000, max: 120 },
  // Sensitive Auth & Password attempts: 10 req / 15m
  auth: { windowMs: 15 * 60 * 1000, max: 10 },
  // AI solver & Resume processing: 30 req / 5m
  ai: { windowMs: 5 * 60 * 1000, max: 30 },
  // Payment initiation & checkout: 15 req / 10m
  payment: { windowMs: 10 * 60 * 1000, max: 15 },
  // Strict bot & scraping defense: 40 req / 1m
  strict: { windowMs: 60 * 1000, max: 40 },
  // Portfolio media upload URLs (2MB images / 4MB videos): 10 req / 10m
  mediaUpload: { windowMs: 10 * 60 * 1000, max: 10 },
  // Portfolio save/publish actions: 20 req / 1m
  portfolioSave: { windowMs: 60 * 1000, max: 20 },
} as const;

export type RateLimitTier = keyof typeof RATE_LIMIT_PROFILES;

/**
 * Checks and updates rate limits using a precise sliding window algorithm.
 */
export function checkRateLimit(
  key: string,
  options: RateLimitOptions = RATE_LIMIT_PROFILES.api
): RateLimitResult {
  const now = Date.now();
  const cutoff = now - options.windowMs;
  const cost = options.cost ?? 1;

  let record = windowStore.get(key);

  if (!record) {
    record = { timestamps: [], lastSeen: now };
    windowStore.set(key, record);
  }

  // Filter timestamps within the sliding window
  record.timestamps = record.timestamps.filter((ts) => ts > cutoff);
  record.lastSeen = now;

  const currentCount = record.timestamps.length;
  const isAllowed = currentCount + cost <= options.max;

  if (isAllowed) {
    for (let i = 0; i < cost; i++) {
      record.timestamps.push(now);
    }
  }

  // Calculate reset time and remaining requests
  const oldest = record.timestamps[0] || now;
  const resetMs = Math.max(0, oldest + options.windowMs - now);
  const resetSeconds = Math.ceil(resetMs / 1000);
  const remaining = Math.max(0, options.max - record.timestamps.length);

  return {
    success: isAllowed,
    limit: options.max,
    remaining,
    resetSeconds,
    retryAfterSeconds: isAllowed ? 0 : resetSeconds,
  };
}

/**
 * Reset rate limit for a specific key (useful for test suites or manual unlocks)
 */
export function resetRateLimitKey(key: string): void {
  windowStore.delete(key);
}

/**
 * Automatic background GC cleanup every 2 minutes to prevent unbounded memory growth
 */
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    const maxRetention = 15 * 60 * 1000; // 15 mins
    for (const [key, record] of windowStore.entries()) {
      if (now - record.lastSeen > maxRetention) {
        windowStore.delete(key);
      }
    }
  }, 2 * 60 * 1000).unref?.();
}
