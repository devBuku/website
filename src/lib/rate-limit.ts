type Bucket = {
  count: number;
  resetAt: number;
};

export const DEFAULT_RATE_LIMIT_MAX = 60;
export const DEFAULT_RATE_LIMIT_WINDOW_MS = 60_000;

export type RateLimiterOptions = {
  max: number;
  windowMs: number;
  now?: () => number;
};

export type RateLimitCheck = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

export type RateLimiter = {
  check: (key: string) => RateLimitCheck;
  size: () => number;
};

/**
 * Fixed-window limiter kept in process memory. On a serverless platform each
 * instance has its own map, so this only slows casual abuse; the platform
 * firewall is the real limit. The clock is injectable so tests need not wait.
 */
export function createRateLimiter({
  max,
  windowMs,
  now = Date.now,
}: RateLimiterOptions): RateLimiter {
  const buckets = new Map<string, Bucket>();

  return {
    check(key) {
      const current = now();

      if (buckets.size > 1000) {
        for (const [bucketKey, bucket] of buckets) {
          if (bucket.resetAt <= current) {
            buckets.delete(bucketKey);
          }
        }
      }

      let bucket = buckets.get(key);

      if (!bucket || bucket.resetAt <= current) {
        bucket = { count: 0, resetAt: current + windowMs };
        buckets.set(key, bucket);
      }

      bucket.count += 1;

      return {
        allowed: bucket.count <= max,
        remaining: Math.max(0, max - bucket.count),
        retryAfterSeconds: Math.max(
          1,
          Math.ceil((bucket.resetAt - current) / 1000),
        ),
      };
    },

    size() {
      return buckets.size;
    },
  };
}

function positiveNumber(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === "") {
    return fallback;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/**
 * Builds a limiter from RATE_LIMIT_MAX and RATE_LIMIT_WINDOW_MS. Missing or
 * non-numeric values fall back to 60 requests per minute. Taking the env object
 * as a parameter keeps this testable without touching process.env.
 */
export function createRateLimiterFromEnv(
  env: Record<string, string | undefined> = process.env,
  now?: () => number,
): RateLimiter {
  return createRateLimiter({
    max: positiveNumber(env.RATE_LIMIT_MAX, DEFAULT_RATE_LIMIT_MAX),
    windowMs: positiveNumber(
      env.RATE_LIMIT_WINDOW_MS,
      DEFAULT_RATE_LIMIT_WINDOW_MS,
    ),
    now,
  });
}
