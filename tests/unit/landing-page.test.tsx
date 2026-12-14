import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/solar-system/HeroSolarPreview", () => ({
  HeroSolarPreview: () => <div data-testid="hero-3d-mock" />,
}));

import HomePage from "@/app/page";

describe("HomePage", () => {
  it("renders ORBIT hero, tagline, Explore CTA, and featured worlds", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { name: "ORBIT" })).toBeInTheDocument();
    expect(screen.getByText("Explore Beyond Imagination.")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Explore Universe/i })
    ).toHaveAttribute("href", "/explore");
    expect(screen.getByText("Featured Worlds")).toBeInTheDocument();
  });
});
