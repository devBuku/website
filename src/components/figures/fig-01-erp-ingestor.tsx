import { DiagramNode, FlowArrow } from "./primitives";

const X = 64;
const WIDTH = 132;
const CENTER = X + WIDTH / 2;

export function Fig01ErpIngestor() {
  return (
    <svg
      viewBox="0 0 260 568"
      role="img"
      aria-labelledby="fig-01-title fig-01-desc"
      className="h-auto w-full"
      fill="none"
    >
      <title id="fig-01-title">College ERP resume ingestor</title>
      <desc id="fig-01-desc">
        A student uploads a PDF resume, Nginx proxies the request to the Express
        API, which enqueues the job in Redis. An ingestor worker extracts and
        scores the resume against every job listing, PostgreSQL stores the
        scores, and the student dashboard displays them.
      </desc>

      <DiagramNode
        x={X}
        y={12}
        width={WIDTH}
        title="Student upload"
        lines={["PDF resume"]}
      />
      <FlowArrow x={CENTER} y1={66} y2={82} />

      <DiagramNode
        x={X}
        y={82}
        width={WIDTH}
        title="Nginx"
        lines={["reverse proxy"]}
      />
      <FlowArrow x={CENTER} y1={136} y2={152} />

      <DiagramNode
        x={X}
        y={152}
        width={WIDTH}
        title="Express API"
        lines={["upload endpoint"]}
      />
      <FlowArrow x={CENTER} y1={206} y2={222} />

      <DiagramNode
        x={X}
        y={222}
        width={WIDTH}
        title="Redis"
        lines={["job queue"]}
      />
      <FlowArrow x={CENTER} y1={276} y2={292} />

      <DiagramNode
        x={X}
        y={292}
        width={WIDTH}
        title="Ingestor worker"
        lines={["extract, then score"]}
      />
      <FlowArrow x={CENTER} y1={346} y2={362} />

      <DiagramNode
        x={X}
        y={362}
        width={WIDTH}
        title="Per-job ATS score"
        lines={["one score per listing"]}
      />
      <FlowArrow x={CENTER} y1={416} y2={432} />

      <DiagramNode
        x={X}
        y={432}
        width={WIDTH}
        title="PostgreSQL"
        lines={["scores + listings"]}
      />
      <FlowArrow x={CENTER} y1={486} y2={502} />

      <DiagramNode
        x={X}
        y={502}
        width={WIDTH}
        title="Dashboard"
        lines={["student view"]}
      />
    </svg>
  );
}
