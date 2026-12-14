import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SettingsPage from "@/app/settings/page";
import { useOrbitStore } from "@/store/useOrbitStore";

vi.stubGlobal(
  "fetch",
  vi.fn().mockResolvedValue({
    ok: false,
    json: async () => ({}),
  })
);

describe("SettingsPage", () => {
  it("defaults ambient audio to off and toggles reduced-motion", () => {
    render(<SettingsPage />);

    const audio = screen.getByLabelText(
      "Ambient Space Audio"
    ) as HTMLInputElement;
    expect(audio.checked).toBe(false);

    const reduced = screen.getByLabelText("Reduced Motion Mode");
    fireEvent.click(reduced);
    expect(useOrbitStore.getState().reducedMotion).toBe(true);
  });
});
