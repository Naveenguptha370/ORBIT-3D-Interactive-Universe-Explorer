import { type ReactNode } from "react";

type BadgeVariant = "cyan" | "purple" | "amber" | "red" | "emerald" | "slate";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  cyan: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
  purple: "border-purple-400/30 bg-purple-500/10 text-purple-300",
  amber: "border-amber-400/30 bg-amber-500/10 text-amber-300",
  red: "border-red-400/30 bg-red-500/10 text-red-300",
  emerald: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
  slate: "border-slate-500/30 bg-slate-500/10 text-slate-300",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({
  children,
  variant = "cyan",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium tracking-wide ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
