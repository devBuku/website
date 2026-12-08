import type { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import * as catchAll from "@/app/api/[...path]/route";

const methods = [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS",
] as const;

function makeRequest(method: string, path: string) {
  return new Request(`http://localhost${path}`, {
    method,
  }) as unknown as NextRequest;
}

describe("catch-all API route", () => {
  it.each(["/api/nope", "/api/a/b/c"])(
    "returns the JSON 404 for every supported method on %s",
    async (path) => {
      for (const method of methods) {
        const response = await catchAll[method](
          makeRequest(method, path),
          undefined,
        );

        expect(response.status).toBe(404);
        expect(response.headers.get("Cache-Control")).toBe("no-store");
        expect(await response.json()).toEqual({
          error: { code: "not_found", message: expect.any(String) },
        });
      }
    },
  );
});
