export function SkeletonCard({ className = "h-56" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`orbit-glass animate-pulse rounded-2xl p-5 ${className}`}
    >
      <div className="h-4 w-24 rounded bg-white/10" />
      <div className="mt-4 h-6 w-2/3 rounded bg-white/10" />
      <div className="mt-3 h-3 w-full rounded bg-white/5" />
      <div className="mt-2 h-3 w-4/5 rounded bg-white/5" />
    </div>
  );
}
