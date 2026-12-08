import { describe, expect, it } from "vitest";
import { z } from "zod";
import { parseJsonBody } from "@/lib/api/body";

const schema = z.object({
  name: z.string().min(1),
  email: z.email(),
});

const url = "http://localhost/api/test";

function request(body: string, contentType = "application/json", headers = {}) {
  return new Request(url, {
    method: "POST",
    headers: { "content-type": contentType, ...headers },
    body,
  });
}

describe("parseJsonBody", () => {
  it("returns 415 for a text/plain body", async () => {
    const result = await parseJsonBody(request("hello", "text/plain"), schema);

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(415);
    expect((await result.response.json()).error.code).toBe(
      "unsupported_media_type",
    );
  });

  it("returns 413 when the declared length is over the limit", async () => {
    const result = await parseJsonBody(
      request("{}", "application/json", { "content-length": "20000" }),
      schema,
    );

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(413);
  });

  it("returns 413 when the actual body is over the limit", async () => {
    const result = await parseJsonBody(
      request(JSON.stringify({ name: "x".repeat(200) })),
      schema,
      100,
    );

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(413);
  });

  it("returns 400 for invalid JSON", async () => {
    const result = await parseJsonBody(request("{oops"), schema);

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(400);

    const body = await result.response.json();
    expect(body.error.code).toBe("bad_request");
    expect(body.error.message).toContain("not valid JSON");
  });

  it("returns 400 naming the fields when the schema fails", async () => {
    const result = await parseJsonBody(
      request(JSON.stringify({ name: 7, email: "SECRET-VALUE" })),
      schema,
    );

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(400);

    const body = await result.response.json();
    expect(body.error.message).toContain("name");
    expect(body.error.message).toContain("email");
    expect(body.error.message).not.toContain("SECRET-VALUE");
  });

  it("returns the parsed data when the body is valid", async () => {
    const result = await parseJsonBody(
      request(JSON.stringify({ name: "Ada", email: "ada@example.com" })),
      schema,
    );

    expect(result).toEqual({
      ok: true,
      data: { name: "Ada", email: "ada@example.com" },
    });
  });

  it("accepts a JSON content type with a charset parameter", async () => {
    const result = await parseJsonBody(
      request(JSON.stringify({ name: "Ada", email: "ada@example.com" }), "application/json; charset=utf-8"),
      schema,
    );

    expect(result.ok).toBe(true);
  });
});
