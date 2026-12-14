import { type ReactNode } from "react";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

export function GlassPanel({
  children,
  className = "",
  glow = false,
}: GlassPanelProps) {
  return (
    <div
      className={`orbit-glass rounded-2xl ${glow ? "orbit-glow" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
