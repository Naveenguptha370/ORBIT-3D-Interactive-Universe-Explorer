"use client";

import { useEffect } from "react";
import { useOrbitStore } from "@/store/useOrbitStore";

/**
 * Syncs OS-level `prefers-reduced-motion` preference into ORBIT's store.
 */
export function useSystemReducedMotion() {
  const setReducedMotion = useOrbitStore((s) => s.setReducedMotion);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setReducedMotion(true);
    }

    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [setReducedMotion]);
}
