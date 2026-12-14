import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";

describe("UI primitives", () => {
  it("renders Badge, Button, and GlassPanel with accessible content", () => {
    render(
      <GlassPanel glow>
        <Badge variant="cyan">Telemetry</Badge>
        <Button variant="primary">Launch</Button>
      </GlassPanel>
    );

    expect(screen.getByText("Telemetry")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Launch" })).toBeInTheDocument();
  });
});
