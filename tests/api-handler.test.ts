import type { NextRequest } from "next/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { withErrorHandling } from "@/lib/api/handler";

function makeRequest(path = "/api/demo", method = "POST") {
  return new Request(`http://localhost${path}`, { method }) as NextRequest;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("withErrorHandling", () => {
  it("returns the handler response when nothing throws", async () => {
    const handler = withErrorHandling(async () =>
      Response.json({ status: "ok" }, { status: 201 }),
    );

    const response = await handler(makeRequest(), undefined);

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  it("turns a thrown Error into a 500 whose body omits the message", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const handler = withErrorHandling(async () => {
      throw new Error("SECRET-DETAIL");
    });

    const response = await handler(makeRequest(), undefined);
    const text = await response.text();

    expect(response.status).toBe(500);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(text).not.toContain("SECRET-DETAIL");
    expect(JSON.parse(text)).toEqual({
      error: { code: "internal_error", message: expect.any(String) },
    });
  });

  it("logs one JSON line with only the method, path and error name", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    const handler = withErrorHandling(async () => {
      throw new Error("SECRET-DETAIL");
    });

    await handler(makeRequest("/api/demo", "PATCH"), undefined);

    expect(log).toHaveBeenCalledTimes(1);

    const line = log.mock.calls[0]?.[0] as string;
    expect(JSON.parse(line)).toEqual({
      method: "PATCH",
      path: "/api/demo",
      error: "Error",
    });
    expect(line).not.toContain("SECRET-DETAIL");
  });

  it("names a thrown non-Error value without leaking it", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    const handler = withErrorHandling(async () => {
      throw "SECRET-STRING";
    });

    const response = await handler(makeRequest(), undefined);
    const line = log.mock.calls[0]?.[0] as string;

    expect(response.status).toBe(500);
    expect(JSON.parse(line).error).toBe("UnknownError");
    expect(line).not.toContain("SECRET-STRING");
  });
});
