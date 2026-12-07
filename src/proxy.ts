import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { createRateLimiter } from "@/lib/rate-limit";

const DEFAULT_MAX = 60;
const DEFAULT_WINDOW_MS = 60_000;

function positiveNumber(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === "") {
    return fallback;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

const limiter = createRateLimiter({
  max: positiveNumber(process.env.RATE_LIMIT_MAX, DEFAULT_MAX),
  windowMs: positiveNumber(process.env.RATE_LIMIT_WINDOW_MS, DEFAULT_WINDOW_MS),
});

function clientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");

  if (!forwarded) {
    return "unknown";
  }

  const first = forwarded.split(",")[0]?.trim();
  return first || "unknown";
}

export function proxy(request: NextRequest): Response {
  const result = limiter.check(clientKey(request));

  if (!result.allowed) {
    return Response.json(
      {
        error: {
          code: "rate_limited",
          message: "Too many requests. Try again later.",
        },
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(result.retryAfterSeconds),
          "Cache-Control": "no-store",
        },
      },
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/api/:path*",
};
