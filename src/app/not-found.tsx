import type { Metadata } from "next";
import { ActionLink } from "@/components/action-link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto w-full max-w-[1080px] px-6 py-20 sm:py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          404
        </p>
        <h1 className="mt-4 max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
          This page does not exist.
        </h1>
        <p className="mt-5 max-w-md leading-relaxed text-ink-soft">
          The address may be mistyped, or the page may have moved.
        </p>
        <div className="mt-10">
          <ActionLink href="/">Back to home</ActionLink>
        </div>
      </div>
    </section>
  );
}
