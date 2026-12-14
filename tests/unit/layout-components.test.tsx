import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/layout/Footer";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonCard } from "@/components/ui/SkeletonCard";

describe("Layout and state components", () => {
  it("renders Footer with ORBIT attribution and links", () => {
    render(<Footer />);
    expect(screen.getByText("ORBIT")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Planets" })).toHaveAttribute(
      "href",
      "/planets"
    );
  });

  it("renders EmptyState and SkeletonCard", () => {
    render(
      <>
        <EmptyState
          title="No Results"
          description="Try another filter."
          actionLabel="Explore"
          actionHref="/explore"
        />
        <SkeletonCard />
      </>
    );
    expect(screen.getByText("No Results")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore" })).toHaveAttribute(
      "href",
      "/explore"
    );
  });
});
