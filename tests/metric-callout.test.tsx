// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MetricCallout } from "@/components/metric-callout";
import { PLACEHOLDER_TAG, TBD } from "@/lib/labels";

afterEach(cleanup);

describe("MetricCallout", () => {
  it("renders the placeholder tag for a placeholder metric", () => {
    render(
      <MetricCallout
        project="Pulse Check"
        metric={{
          label: "Uptime",
          value: null,
          unit: null,
          status: "placeholder",
        }}
      />,
    );

    expect(screen.getByText(PLACEHOLDER_TAG)).toBeDefined();
    expect(screen.getByText(TBD)).toBeDefined();
  });

  it("renders a measured value without the placeholder tag", () => {
    render(
      <MetricCallout
        project="Pulse Check"
        metric={{
          label: "Uptime",
          value: "99.9",
          unit: "%",
          status: "measured",
        }}
      />,
    );

    expect(screen.queryByText(PLACEHOLDER_TAG)).toBeNull();
    expect(screen.getByText("99.9")).toBeDefined();
    expect(screen.getByText("%")).toBeDefined();
  });
});
