const MONO_FAMILY = "var(--font-geist-mono), ui-monospace, monospace";

const TITLE_SIZE = 10;
const LINE_SIZE = 8.5;
const LINE_HEIGHT = 10;
const NODE_PADDING = 44;

/**
 * Square diagram node. The height grows with the number of detail lines so the
 * text never collides with the 1px border at phone width.
 */
export function DiagramNode({
  x,
  y,
  width,
  title,
  lines = [],
}: {
  x: number;
  y: number;
  width: number;
  title: string;
  lines?: string[];
}) {
  const height = NODE_PADDING + lines.length * LINE_HEIGHT;
  const block = TITLE_SIZE + (lines.length ? 4 + lines.length * LINE_HEIGHT : 0);
  const titleY = y + (height - block) / 2 + TITLE_SIZE;
  const centerX = x + width / 2;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="var(--surface)"
        stroke="var(--line-strong)"
        strokeWidth={1}
      />
      <text
        x={centerX}
        y={titleY}
        textAnchor="middle"
        fill="var(--ink)"
        fontFamily={MONO_FAMILY}
        fontSize={TITLE_SIZE}
        letterSpacing="0.02em"
      >
        {title}
      </text>
      {lines.map((line, index) => (
        <text
          key={`${line}-${index}`}
          x={centerX}
          y={titleY + 11 + index * LINE_HEIGHT}
          textAnchor="middle"
          fill="var(--muted)"
          fontFamily={MONO_FAMILY}
          fontSize={LINE_SIZE}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function ArrowHead({ x, y, direction }: { x: number; y: number; direction: "down" | "right" }) {
  const wing = 3.5;

  if (direction === "down") {
    return <path d={`M${x - wing} ${y - 5}L${x} ${y}L${x + wing} ${y - 5}`} />;
  }

  return <path d={`M${x - 5} ${y - wing}L${x} ${y}L${x - 5} ${y + wing}`} />;
}

/** Straight vertical connector between two stacked nodes. */
export function FlowArrow({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <g
      aria-hidden="true"
      fill="none"
      stroke="var(--line-strong)"
      strokeWidth={1}
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <path d={`M${x} ${y1}V${y2 - 2}`} />
      <ArrowHead x={x} y={y2} direction="down" />
    </g>
  );
}

/**
 * Orthogonal connector from the side of a main node, down a lane, and into the
 * side of a branch node. Keeps branches readable in one narrow column.
 */
export function BranchArrow({
  fromX,
  fromY,
  toX,
  toY,
  laneX,
}: {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  laneX: number;
}) {
  return (
    <g
      aria-hidden="true"
      fill="none"
      stroke="var(--line-strong)"
      strokeWidth={1}
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <path d={`M${fromX} ${fromY}H${laneX}V${toY}H${toX - 2}`} />
      <ArrowHead x={toX} y={toY} direction="right" />
    </g>
  );
}

