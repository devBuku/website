"use client";

import "./globals.css";
import { useEffect, useLayoutEffect } from "react";

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})()`;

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

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Global error", digestOf(error) ?? "no digest");
  }, [error]);

  // The inline script only runs for a server-rendered error document; after a
  // client-side error the boundary must apply the stored theme itself.
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem("theme");

      if (stored === "light" || stored === "dark") {
        document.documentElement.setAttribute("data-theme", stored);
      }
    } catch {
      // Storage can be blocked; the default light theme is still readable.
    }
  }, []);

  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <title>Something went wrong</title>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-canvas font-sans text-ink">
        <main className="mx-auto flex w-full max-w-[1080px] flex-1 flex-col justify-center px-6 py-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Error
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
            Something went wrong.
          </h1>
          <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
            The site could not be rendered. Try again, or return home.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={() => retry()} className={button}>
              Try again
            </button>
            {/* A full page load is deliberate: it recovers from a broken router. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className={link}>
              Back to home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
