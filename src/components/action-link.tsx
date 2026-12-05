import type { ReactNode } from "react";
import Link from "next/link";

const base =
  "inline-flex h-11 items-center justify-center border px-5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-150 ease-out";

const variants = {
  solid: "border-ink bg-ink text-canvas hover:border-ink-soft hover:bg-ink-soft",
  outline: "border-line bg-transparent text-ink hover:border-ink",
} as const;

export function ActionLink({
  href,
  children,
  variant = "solid",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  external?: boolean;
}) {
  const className = `${base} ${variants[variant]}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={className}
      >
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
