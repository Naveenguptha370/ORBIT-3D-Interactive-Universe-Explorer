import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useDebounce } from "@/hooks/useDebounce";

function DebounceHarness({ value }: { value: string }) {
  const debounced = useDebounce(value, 50);
  return <span>{debounced}</span>;
}

describe("useDebounce", () => {
  it("renders initial debounced value immediately", () => {
    render(<DebounceHarness value="neptune" />);
    expect(screen.getByText("neptune")).toBeInTheDocument();
  });
});
