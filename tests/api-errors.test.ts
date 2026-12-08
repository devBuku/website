import { describe, expect, it } from "vitest";
import {
  apiNotFound,
  badRequest,
  internalError,
  methodNotAllowed,
  payloadTooLarge,
  rateLimited,
  unsupportedMediaType,
  type ErrorCode,
} from "@/lib/api/errors";

type Case = {
  name: string;
  response: Response;
  status: number;
  code: ErrorCode;
};

const cases: Case[] = [
  {
    name: "badRequest",
    response: badRequest(),
    status: 400,
    code: "bad_request",
  },
  {
    name: "apiNotFound",
    response: apiNotFound(),
    status: 404,
    code: "not_found",
  },
  {
    name: "methodNotAllowed",
    response: methodNotAllowed("GET"),
    status: 405,
    code: "method_not_allowed",
  },
  {
    name: "payloadTooLarge",
    response: payloadTooLarge(),
    status: 413,
    code: "payload_too_large",
  },
  {
    name: "unsupportedMediaType",
    response: unsupportedMediaType(),
    status: 415,
    code: "unsupported_media_type",
  },
  {
    name: "rateLimited",
    response: rateLimited(30),
    status: 429,
    code: "rate_limited",
  },
  {
    name: "internalError",
    response: internalError(),
    status: 500,
    code: "internal_error",
  },
];

describe.each(cases)("$name", ({ response, status, code }) => {
  it("returns the expected status and JSON error shape", async () => {
    expect(response.status).toBe(status);

    const body = await response.json();

    expect(body).toEqual({
      error: { code, message: expect.any(String) },
    });
  });

  it("marks the response as no-store", () => {
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(response.headers.get("Content-Type")).toContain("application/json");
  });
});

describe("methodNotAllowed", () => {
  it("sets the Allow header", () => {
    const response = methodNotAllowed("GET, HEAD");

    expect(response.headers.get("Allow")).toBe("GET, HEAD");
  });
});

describe("rateLimited", () => {
  it("sets Retry-After as a positive whole number of seconds", () => {
    const response = rateLimited(2.2);
    const retryAfter = response.headers.get("Retry-After");

    expect(retryAfter).toBe("3");
    expect(Number.isInteger(Number(retryAfter))).toBe(true);
    expect(Number(retryAfter)).toBeGreaterThan(0);
  });

  it("never reports less than one second", () => {
    expect(rateLimited(0).headers.get("Retry-After")).toBe("1");
    expect(rateLimited(-5).headers.get("Retry-After")).toBe("1");
  });
});

describe("badRequest", () => {
  it("keeps the custom message in the error body", async () => {
    const body = await badRequest("Invalid fields: name.").json();

    expect(body.error.message).toBe("Invalid fields: name.");
  });
});
