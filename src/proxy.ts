import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { createRateLimiterFromEnv } from "@/lib/rate-limit";

const limiter = createRateLimiterFromEnv();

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
