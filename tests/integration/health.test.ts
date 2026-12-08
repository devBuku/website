import type { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import {
  DELETE,
  GET,
  PATCH,
  POST,
  PUT,
} from "@/app/api/health/route";

const url = "http://localhost/api/health";

function makeRequest(method = "GET") {
  return new Request(url, { method }) as unknown as NextRequest;
}

describe("GET /api/health", () => {
  it("returns 200, the status body and no-store", async () => {
    const response = await GET(makeRequest(), undefined);

    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(await response.json()).toEqual({ status: "ok" });
  });
});

describe.each([
  ["POST", POST],
  ["PUT", PUT],
  ["PATCH", PATCH],
  ["DELETE", DELETE],
] as const)("%s /api/health", (method, handler) => {
  it("returns 405 with Allow: GET and the JSON error shape", async () => {
    const response = await handler(makeRequest(method), undefined);

    expect(response.status).toBe(405);
    expect(response.headers.get("Allow")).toBe("GET");
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(await response.json()).toEqual({
      error: {
        code: "method_not_allowed",
        message: expect.any(String),
      },
    });
  });
});
