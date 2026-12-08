import type { NextRequest } from "next/server";
import { internalError } from "./errors";

export type RouteHandler<Context = unknown> = (
  request: NextRequest,
  context: Context,
) => Response | Promise<Response>;

/**
 * Runs a route handler and turns any thrown value into a detail-free 500. Only
 * the method, path and error name are logged, so bodies, cookies and
 * authorization headers never reach the server log.
 */
export function withErrorHandling<Context = unknown>(
  handler: RouteHandler<Context>,
): RouteHandler<Context> {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      const name = error instanceof Error ? error.name : "UnknownError";

      console.error(
        JSON.stringify({
          method: request.method,
          path: new URL(request.url).pathname,
          error: name,
        }),
      );

      return internalError();
    }
  };
}
