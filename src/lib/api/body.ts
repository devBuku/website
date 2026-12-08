import type { ZodType } from "zod";
import {
  badRequest,
  payloadTooLarge,
  unsupportedMediaType,
} from "./errors";

export type JsonBodyResult<T> =
  | { ok: true; data: T }
  | { ok: false; response: Response };

function isJsonContentType(value: string | null): boolean {
  if (!value) {
    return false;
  }

  const [mediaType] = value.split(";");
  return mediaType.trim().toLowerCase() === "application/json";
}

/**
 * Reads a JSON body with the checks from PLAN.md. On failure it returns a ready
 * response, so callers never have to build error bodies themselves. Field paths
 * are the only detail exposed; values and stack traces stay server-side.
 */
export async function parseJsonBody<T>(
  request: Request,
  schema: ZodType<T>,
  maxBytes = 10_000,
): Promise<JsonBodyResult<T>> {
  if (!isJsonContentType(request.headers.get("content-type"))) {
    return { ok: false, response: unsupportedMediaType() };
  }

  const declared = Number(request.headers.get("content-length"));

  if (Number.isFinite(declared) && declared > maxBytes) {
    return { ok: false, response: payloadTooLarge() };
  }

  const body = await request.arrayBuffer();

  if (body.byteLength > maxBytes) {
    return { ok: false, response: payloadTooLarge() };
  }

  let value: unknown;

  try {
    value = JSON.parse(new TextDecoder().decode(body));
  } catch {
    return {
      ok: false,
      response: badRequest("The request body is not valid JSON."),
    };
  }

  const parsed = schema.safeParse(value);

  if (!parsed.success) {
    const fields = [
      ...new Set(
        parsed.error.issues.map((issue) => issue.path.join(".") || "body"),
      ),
    ];

    return {
      ok: false,
      response: badRequest(`Invalid fields: ${fields.join(", ")}.`),
    };
  }

  return { ok: true, data: parsed.data };
}
