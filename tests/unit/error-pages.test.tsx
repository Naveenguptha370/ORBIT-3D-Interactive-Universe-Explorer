import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import NotFound from "@/app/not-found";
import GlobalError from "@/app/error";

describe("Error and NotFound pages", () => {
  it("renders 404 NotFound page with return link", () => {
    render(<NotFound />);
    expect(screen.getByText("Coordinates Not Found")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Return to Mission Control" })
    ).toHaveAttribute("href", "/");
  });

  it("renders GlobalError and triggers reset callback", () => {
    const reset = vi.fn();
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<GlobalError error={new Error("Boom")} reset={reset} />);

    fireEvent.click(screen.getByRole("button", { name: "Retry Module" }));
    expect(reset).toHaveBeenCalledTimes(1);
  });
});
