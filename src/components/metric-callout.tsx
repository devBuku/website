import type { Metric } from "@/content/schema";
import { PLACEHOLDER_TAG, TBD } from "@/lib/labels";
import { Tag } from "./tag";

export function MetricCallout({
  project,
  metric,
}: {
  project: string;
  metric: Metric;
}) {
  const isPlaceholder = metric.status === "placeholder";

  return (
    <div className="flex h-full flex-col justify-between bg-canvas p-6 transition-colors duration-150 ease-out hover:bg-surface">
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          {project}
        </p>
        {isPlaceholder ? <Tag>{PLACEHOLDER_TAG}</Tag> : null}
      </div>

      <div className="mt-10">
        <p
          className={`font-mono text-3xl tracking-tight ${
            isPlaceholder ? "text-muted" : "text-ink"
          }`}
        >
          {isPlaceholder ? TBD : metric.value}
          {metric.unit ? (
            <span className="ml-2 text-sm text-muted">{metric.unit}</span>
          ) : null}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          {metric.label}
        </p>
      </div>
    </div>
  );
}
