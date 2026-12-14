import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "@/components/layout/Navbar";

vi.mock("next/navigation", () => ({
  usePathname: () => "/planets",
}));

describe("Navbar", () => {
  it("renders ORBIT brand and toggles mobile navigation drawer", () => {
    render(<Navbar />);
    expect(screen.getByText("ORBIT")).toBeInTheDocument();

    const toggle = screen.getByLabelText("Open navigation menu");
    fireEvent.click(toggle);
    expect(screen.getByLabelText("Mobile Navigation")).toBeInTheDocument();
  });
});
