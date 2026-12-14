"use client";

import { useEffect } from "react";

interface ExplorationLoggerProps {
  targetType:
    | "planet"
    | "celestial_object"
    | "earth"
    | "asteroid"
    | "discovery";
  targetSlug: string;
  targetName: string;
}

/**
 * Records authenticated user exploration visits to `/api/history`.
 * Fails silently when unauthenticated so public browsing stays seamless.
 */
export function ExplorationLogger({
  targetType,
  targetSlug,
  targetName,
}: ExplorationLoggerProps) {
  useEffect(() => {
    fetch("/api/history", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ targetType, targetSlug, targetName }),
    }).catch(() => {
      // Non-fatal
    });
  }, [targetType, targetSlug, targetName]);

  return null;
}
