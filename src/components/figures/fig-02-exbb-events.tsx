import { BranchArrow, DiagramNode, FlowArrow } from "./primitives";

const MAIN_X = 8;
const MAIN_WIDTH = 132;
const MAIN_CENTER = MAIN_X + MAIN_WIDTH / 2;

const BRANCH_X = 160;
const BRANCH_WIDTH = 92;
const BRANCH_CENTER = BRANCH_X + BRANCH_WIDTH / 2;

export function Fig02ExbbEvents() {
  return (
    <svg
      viewBox="0 0 260 308"
      role="img"
      aria-labelledby="fig-02-title fig-02-desc"
      className="h-auto w-full"
      fill="none"
    >
      <title id="fig-02-title">Excalidraw clone real-time event path</title>
      <desc id="fig-02-desc">
        Browser A sends a drawing event to the WebSocket server. The server
        authenticates the user, checks room access and validates the message,
        then broadcasts to the room and Browser B. The same server writes events
        through Prisma to PostgreSQL for persistence.
      </desc>

      <DiagramNode
        x={MAIN_X}
        y={12}
        width={MAIN_WIDTH}
        title="Browser A"
        lines={["draw event"]}
      />
      <FlowArrow x={MAIN_CENTER} y1={66} y2={82} />

      <DiagramNode
        x={MAIN_X}
        y={82}
        width={MAIN_WIDTH}
        title="WebSocket server"
        lines={["authenticate", "check room access", "validate message"]}
      />
      <FlowArrow x={MAIN_CENTER} y1={156} y2={172} />

      <DiagramNode
        x={MAIN_X}
        y={172}
        width={MAIN_WIDTH}
        title="Broadcast to room"
        lines={["same room"]}
      />
      <FlowArrow x={MAIN_CENTER} y1={226} y2={242} />

      <DiagramNode
        x={MAIN_X}
        y={242}
        width={MAIN_WIDTH}
        title="Browser B"
        lines={["updated canvas"]}
      />

      <BranchArrow
        fromX={MAIN_X + MAIN_WIDTH}
        fromY={119}
        toX={BRANCH_X}
        toY={199}
        laneX={150}
      />

      <DiagramNode
        x={BRANCH_X}
        y={172}
        width={BRANCH_WIDTH}
        title="Prisma"
        lines={["persist events"]}
      />
      <FlowArrow x={BRANCH_CENTER} y1={226} y2={240} />

      <DiagramNode
        x={BRANCH_X}
        y={240}
        width={BRANCH_WIDTH}
        title="PostgreSQL"
        lines={["event log"]}
      />
    </svg>
  );
}
