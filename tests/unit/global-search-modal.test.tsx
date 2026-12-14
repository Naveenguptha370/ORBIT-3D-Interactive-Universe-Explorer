import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GlobalSearchModal } from "@/components/layout/GlobalSearchModal";

describe("GlobalSearchModal", () => {
  it("opens and closes the Global Universe Search dialog", () => {
    render(<GlobalSearchModal />);
    fireEvent.click(screen.getByLabelText("Open global search"));
    expect(
      screen.getByRole("dialog", { name: "Global Universe Search" })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Close search"));
    expect(
      screen.queryByRole("dialog", { name: "Global Universe Search" })
    ).not.toBeInTheDocument();
  });
});
