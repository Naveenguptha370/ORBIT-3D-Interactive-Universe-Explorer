import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSystemReducedMotion } from "@/hooks/useReducedMotion";
import { useOrbitStore } from "@/store/useOrbitStore";

function ReducedMotionHarness() {
  useSystemReducedMotion();
  return null;
}

describe("useSystemReducedMotion", () => {
  let listeners: Array<(event: MediaQueryListEvent) => void>;
  let removeEventListenerSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    listeners = [];
    removeEventListenerSpy = vi.fn();
    useOrbitStore.setState({ reducedMotion: false });

    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((query: string) => ({
        matches: true,
        media: query,
        onchange: null,
        addEventListener: (
          _event: string,
          handler: (event: MediaQueryListEvent) => void
        ) => {
          listeners.push(handler);
        },
        removeEventListener: removeEventListenerSpy,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }))
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("syncs initial preference, reacts to changes, and cleans up on unmount", () => {
    const { unmount } = render(<ReducedMotionHarness />);

    expect(useOrbitStore.getState().reducedMotion).toBe(true);
    expect(listeners).toHaveLength(1);

    act(() => {
      listeners[0]({ matches: false } as MediaQueryListEvent);
    });
    expect(useOrbitStore.getState().reducedMotion).toBe(false);

    unmount();
    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      "change",
      listeners[0]
    );
  });
});
