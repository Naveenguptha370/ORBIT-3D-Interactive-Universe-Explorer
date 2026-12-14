import Link from "next/link";
import { GlassPanel } from "./GlassPanel";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <GlassPanel className="p-8 text-center">
      <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
        {title}
      </h3>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-5 inline-flex rounded-full border border-cyan-400/40 bg-cyan-500/15 px-5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
        >
          {actionLabel}
        </Link>
      )}
    </GlassPanel>
  );
}
