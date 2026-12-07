type Bucket = {
  count: number;
  resetAt: number;
};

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
