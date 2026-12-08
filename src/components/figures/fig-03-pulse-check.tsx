import { BranchArrow, DiagramNode, FlowArrow } from "./primitives";

const MAIN_X = 8;
const MAIN_WIDTH = 132;
const MAIN_CENTER = MAIN_X + MAIN_WIDTH / 2;

const BRANCH_X = 160;
const BRANCH_WIDTH = 92;

export function Fig03PulseCheck() {
  return (
    <svg
      viewBox="0 0 260 438"
      role="img"
      aria-labelledby="fig-03-title fig-03-desc"
      className="h-auto w-full"
      fill="none"
    >
      <title id="fig-03-title">Pulse Check monitoring pipeline, planned</title>
      <desc id="fig-03-desc">
        Planned pipeline: the scheduler enqueues checks in Redis, a worker
        performs each HTTP check and measures latency, PostgreSQL stores status
        and latency, and the API reads that history for the dashboard. A failed
        check also triggers a notification.
      </desc>

      <DiagramNode
        x={MAIN_X}
        y={12}
        width={MAIN_WIDTH}
        title="Scheduler"
        lines={["enqueue checks"]}
      />
      <FlowArrow x={MAIN_CENTER} y1={66} y2={82} />

      <DiagramNode
        x={MAIN_X}
        y={82}
        width={MAIN_WIDTH}
        title="Redis queue"
        lines={["pending checks"]}
      />
      <FlowArrow x={MAIN_CENTER} y1={136} y2={152} />

      <DiagramNode
        x={MAIN_X}
        y={152}
        width={MAIN_WIDTH}
        title="Worker"
        lines={["HTTP check", "measure latency"]}
      />
      <FlowArrow x={MAIN_CENTER} y1={216} y2={232} />

      <DiagramNode
        x={MAIN_X}
        y={232}
        width={MAIN_WIDTH}
        title="PostgreSQL"
        lines={["status + latency"]}
      />
      <FlowArrow x={MAIN_CENTER} y1={286} y2={302} />

      <DiagramNode
        x={MAIN_X}
        y={302}
        width={MAIN_WIDTH}
        title="API"
        lines={["read history"]}
      />
      <FlowArrow x={MAIN_CENTER} y1={356} y2={372} />

      <DiagramNode
        x={MAIN_X}
        y={372}
        width={MAIN_WIDTH}
        title="Dashboard"
        lines={["uptime view"]}
      />

      <BranchArrow
        fromX={MAIN_X + MAIN_WIDTH}
        fromY={184}
        toX={BRANCH_X}
        toY={259}
        laneX={150}
      />

      <DiagramNode
        x={BRANCH_X}
        y={232}
        width={BRANCH_WIDTH}
        title="Notifications"
        lines={["on failure"]}
      />
    </svg>
  );
}
