interface TelemetryMetric {
  label: string;
  value: string;
}

export function TelemetryGrid({ metrics }: { metrics: TelemetryMetric[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-xl bg-white/5 p-3">
          <dt className="text-xs text-slate-400">{metric.label}</dt>
          <dd className="mt-0.5 font-semibold text-white">{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}
