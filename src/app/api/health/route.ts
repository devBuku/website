import { methodNotAllowed } from "@/lib/api/errors";
import { withErrorHandling } from "@/lib/api/handler";

const ok = () =>
  Response.json(
    { status: "ok" },
    { headers: { "Cache-Control": "no-store" } },
  );

const notAllowed = () => methodNotAllowed("GET");

export const GET = withErrorHandling(ok);

export const POST = withErrorHandling(notAllowed);
export const PUT = withErrorHandling(notAllowed);
export const PATCH = withErrorHandling(notAllowed);
export const DELETE = withErrorHandling(notAllowed);
