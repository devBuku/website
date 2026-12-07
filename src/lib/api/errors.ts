const NO_STORE = { "Cache-Control": "no-store" } as const;

export type ErrorCode =
  | "bad_request"
  | "not_found"
  | "method_not_allowed"
  | "unsupported_media_type"
  | "payload_too_large"
  | "rate_limited"
  | "internal_error";

function jsonError(
  status: number,
  code: ErrorCode,
  message: string,
  headers: Record<string, string> = {},
): Response {
  return Response.json(
    { error: { code, message } },
    { status, headers: { ...NO_STORE, ...headers } },
  );
}

export function badRequest(
  message = "The request body is not valid.",
): Response {
  return jsonError(400, "bad_request", message);
}

export function apiNotFound(): Response {
  return jsonError(404, "not_found", "Not found.");
}

export function methodNotAllowed(allow: string): Response {
  return jsonError(405, "method_not_allowed", "Method not allowed.", {
    Allow: allow,
  });
}

export function payloadTooLarge(): Response {
  return jsonError(
    413,
    "payload_too_large",
    "The request body is too large.",
  );
}

export function unsupportedMediaType(): Response {
  return jsonError(
    415,
    "unsupported_media_type",
    "Content-Type must be application/json.",
  );
}

export function rateLimited(retryAfterSeconds: number): Response {
  const seconds = Math.max(1, Math.ceil(retryAfterSeconds));

  return jsonError(429, "rate_limited", "Too many requests.", {
    "Retry-After": String(seconds),
  });
}

export function internalError(): Response {
  return jsonError(500, "internal_error", "Something went wrong.");
}
