import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createRateLimiter,
  createRateLimiterFromEnv,
} from "@/lib/rate-limit";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("createRateLimiter", () => {
  it("allows max requests inside a window and blocks the next one", () => {
    const limiter = createRateLimiter({ max: 2, windowMs: 1000 });

    expect(limiter.check("client").allowed).toBe(true);
    expect(limiter.check("client").allowed).toBe(true);

    const blocked = limiter.check("client");

    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("allows requests again after the window passes", () => {
    const limiter = createRateLimiter({ max: 1, windowMs: 1000 });

    expect(limiter.check("client").allowed).toBe(true);
    expect(limiter.check("client").allowed).toBe(false);

    vi.advanceTimersByTime(1000);

    expect(limiter.check("client").allowed).toBe(true);
  });

  it("tracks different keys independently", () => {
    const limiter = createRateLimiter({ max: 1, windowMs: 1000 });

    expect(limiter.check("first").allowed).toBe(true);
    expect(limiter.check("first").allowed).toBe(false);
    expect(limiter.check("second").allowed).toBe(true);
  });

  it("removes expired entries when the map grows past 1000 keys", () => {
    const limiter = createRateLimiter({ max: 10, windowMs: 1000 });

    for (let index = 0; index < 1001; index += 1) {
      limiter.check(`key-${index}`);
    }

    expect(limiter.size()).toBe(1001);

    vi.advanceTimersByTime(1001);
    limiter.check("fresh");

    expect(limiter.size()).toBe(1);
  });

  it("reports the remaining requests and a positive retry delay", () => {
    const limiter = createRateLimiter({ max: 3, windowMs: 1000 });

    const first = limiter.check("client");
    expect(first.remaining).toBe(2);
    expect(first.retryAfterSeconds).toBe(1);

    const blocked = limiter.check("client");
    const blockedAgain = limiter.check("client");
    expect(blocked.allowed).toBe(true);
    expect(blockedAgain.allowed).toBe(true);
    expect(limiter.check("client").allowed).toBe(false);
  });
});

describe("createRateLimiterFromEnv", () => {
  it("uses 60 requests per 60 seconds when env values are missing", () => {
    const limiter = createRateLimiterFromEnv({});

    for (let index = 0; index < 60; index += 1) {
      expect(limiter.check("client").allowed).toBe(true);
    }

    expect(limiter.check("client").allowed).toBe(false);
  });

  it("falls back to the defaults when env values are not numbers", () => {
    const limiter = createRateLimiterFromEnv({
      RATE_LIMIT_MAX: "lots",
      RATE_LIMIT_WINDOW_MS: "soon",
    });

    for (let index = 0; index < 60; index += 1) {
      expect(limiter.check("client").allowed).toBe(true);
    }

    expect(limiter.check("client").allowed).toBe(false);
  });

  it("reads positive numeric env values", () => {
    const limiter = createRateLimiterFromEnv({
      RATE_LIMIT_MAX: "2",
      RATE_LIMIT_WINDOW_MS: "1000",
    });

    expect(limiter.check("client").allowed).toBe(true);
    expect(limiter.check("client").allowed).toBe(true);
    expect(limiter.check("client").allowed).toBe(false);

    vi.advanceTimersByTime(1000);

    expect(limiter.check("client").allowed).toBe(true);
  });

  it("ignores zero and negative values", () => {
    const limiter = createRateLimiterFromEnv({
      RATE_LIMIT_MAX: "0",
      RATE_LIMIT_WINDOW_MS: "-1",
    });

    for (let index = 0; index < 60; index += 1) {
      expect(limiter.check("client").allowed).toBe(true);
    }

    expect(limiter.check("client").allowed).toBe(false);
  });
});
