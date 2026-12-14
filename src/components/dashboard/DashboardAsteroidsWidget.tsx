"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Radar } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function DashboardAsteroidsWidget() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/asteroids")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number } | null) => {
        if (active && typeof data?.count === "number") {
          setCount(data.count);
        }
      })
      .catch(() => {
        // Non-fatal
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <GlassPanel className="p-5">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
          <Radar className="h-4 w-4 text-amber-300" />
          Near-Earth Object Watch
        </h2>
        <Link
          href="/asteroids"
          className="text-xs text-amber-300 hover:underline"
        >
          Tracker →
        </Link>
      </div>
      <p className="mt-3 text-sm font-medium text-white">
        {count !== null
          ? `${count} Near-Earth approaches indexed`
          : "Loading NASA NeoWs feed..."}
      </p>
      <p className="mt-1 text-xs text-slate-400">
        Live close-approach telemetry from NASA NeoWs.
      </p>
    </GlassPanel>
  );
}
