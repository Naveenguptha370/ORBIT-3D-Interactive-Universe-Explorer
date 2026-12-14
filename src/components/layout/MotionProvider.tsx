"use client";

import { type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { useOrbitStore } from "@/store/useOrbitStore";

export function MotionProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      {children}
    </MotionConfig>
  );
}
