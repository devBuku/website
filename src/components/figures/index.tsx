import { Fig01ErpIngestor } from "./fig-01-erp-ingestor";
import { Fig02ExbbEvents } from "./fig-02-exbb-events";
import { Fig03PulseCheck } from "./fig-03-pulse-check";

const FIGURE_IDS = new Set(["FIG.01", "FIG.02", "FIG.03"]);

/** True only when a figure component exists for this content id. */
export function hasFigure(id: string | null): boolean {
  return id !== null && FIGURE_IDS.has(id);
}

export function ProjectFigure({ id }: { id: string }) {
  switch (id) {
    case "FIG.01":
      return <Fig01ErpIngestor />;
    case "FIG.02":
      return <Fig02ExbbEvents />;
    case "FIG.03":
      return <Fig03PulseCheck />;
    default:
      return null;
  }
}
