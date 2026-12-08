import { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";

async function loadProxy(max = "3") {
  vi.resetModules();
  vi.stubEnv("RATE_LIMIT_MAX", max);
  vi.stubEnv("RATE_LIMIT_WINDOW_MS", "60000");

  return import("@/proxy");
}

function makeRequest(path = "/api/health", forwardedFor?: string) {
  const headers = new Headers();

  if (forwardedFor) {
    headers.set("x-forwarded-for", forwardedFor);
  }

  return new NextRequest(`http://localhost${path}`, { headers });
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("proxy rate limiting", () => {
  it("allows three requests and blocks the fourth from the same IP", async () => {
    const { proxy } = await loadProxy("3");

    for (let index = 0; index < 3; index += 1) {
      expect(proxy(makeRequest("/api/health", "10.0.0.1")).status).toBe(200);
    }

    const blocked = proxy(makeRequest("/api/health", "10.0.0.1"));

    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("Retry-After"))).toBeGreaterThan(0);
    expect(blocked.headers.get("Cache-Control")).toBe("no-store");
    expect(await blocked.json()).toEqual({
      error: {
        code: "rate_limited",
        message: "Too many requests. Try again later.",
      },
    });
  });

  it("allows a different IP while the first is blocked", async () => {
    const { proxy } = await loadProxy("1");

    expect(proxy(makeRequest("/api/health", "10.0.0.1")).status).toBe(200);
    expect(proxy(makeRequest("/api/health", "10.0.0.1")).status).toBe(429);
    expect(proxy(makeRequest("/api/health", "10.0.0.2")).status).toBe(200);
  });

  it("keys on the first entry of a comma-separated x-forwarded-for", async () => {
    const { proxy } = await loadProxy("1");

    expect(
      proxy(makeRequest("/api/health", "10.0.0.1, 10.0.0.9")).status,
    ).toBe(200);
    expect(proxy(makeRequest("/api/health", "10.0.0.1")).status).toBe(429);
  });

  it("uses the fallback key when x-forwarded-for is missing", async () => {
    const { proxy } = await loadProxy("1");

    expect(proxy(makeRequest("/api/health")).status).toBe(200);
    expect(proxy(makeRequest("/api/health")).status).toBe(429);
  });

  it("only guards /api paths through the exported matcher", async () => {
    const { config } = await loadProxy("1");

    expect(config.matcher).toBe("/api/:path*");
  });
});
