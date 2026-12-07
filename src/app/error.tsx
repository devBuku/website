"use client";

import Link from "next/link";
import { useEffect } from "react";

const button =
  "inline-flex h-11 items-center justify-center border border-ink bg-ink px-5 font-mono text-[11px] uppercase tracking-[0.1em] text-canvas transition-colors duration-150 ease-out hover:border-ink-soft hover:bg-ink-soft";
const link =
  "inline-flex h-11 items-center justify-center border border-line px-5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors duration-150 ease-out hover:border-ink";

function digestOf(error: unknown): string | undefined {
  if (error && typeof error === "object" && "digest" in error) {
    const digest = (error as { digest?: unknown }).digest;
    return typeof digest === "string" ? digest : undefined;
  }

  return undefined;
}

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  // Only the digest is safe to surface; messages can leak server details.
  useEffect(() => {
    console.error("Route error", digestOf(error) ?? "no digest");
  }, [error]);

  return (
    <section className="border-b border-line">
      <div className="mx-auto w-full max-w-[1080px] px-6 py-20 sm:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          Error
        </p>
        <h1 className="mt-4 max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
          Something went wrong.
        </h1>
        <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
          This page could not be rendered. Try again, or return home.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={() => retry()} className={button}>
            Try again
          </button>
          <Link href="/" className={link}>
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
