// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ErrorBoundary from "@/app/error";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("error boundary", () => {
  it("never renders the thrown error message", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});

    const { container } = render(
      <ErrorBoundary error={new Error("SECRET-DETAIL")} retry={() => {}} />,
    );

    expect(screen.queryByText(/SECRET-DETAIL/)).toBeNull();
    expect(container.textContent).not.toContain("SECRET-DETAIL");
  });

  it("calls retry once when Try again is clicked", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const retry = vi.fn();

    render(<ErrorBoundary error={{ digest: "abc123" }} retry={retry} />);
    fireEvent.click(screen.getByRole("button", { name: /try again/i }));

    expect(retry).toHaveBeenCalledTimes(1);
  });
});
