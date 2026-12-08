import { apiNotFound } from "@/lib/api/errors";
import { withErrorHandling } from "@/lib/api/handler";

const notFound = withErrorHandling(async () => apiNotFound());

export const GET = notFound;
export const POST = notFound;
export const PUT = notFound;
export const PATCH = notFound;
export const DELETE = notFound;
export const HEAD = notFound;
export const OPTIONS = notFound;
