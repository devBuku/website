import type { ReactNode } from "react";

export function Tag({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase leading-4 tracking-[0.08em] text-muted ${className}`}
    >
      {children}
    </span>
  );
}
