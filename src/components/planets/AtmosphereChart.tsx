interface AtmosphereItem {
  gas: string;
  percentage: string;
}

function parsePercentage(raw: string): number {
  const num = parseFloat(raw.replace(/[^0-9.]/g, ""));
  return Number.isFinite(num) ? Math.min(100, Math.max(2, num)) : 5;
}

export function AtmosphereChart({ items }: { items: AtmosphereItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const width = parsePercentage(item.percentage);
        return (
          <div key={item.gas} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-slate-200">{item.gas}</span>
              <span className="font-semibold text-cyan-300">
                {item.percentage}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
                style={{ width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
