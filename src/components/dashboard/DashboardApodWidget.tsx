"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Telescope } from "lucide-react";
import { type DiscoveryImageItem } from "@/lib/api/nasa";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function DashboardApodWidget() {
  const [apod, setApod] = useState<DiscoveryImageItem | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/apod")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { item?: DiscoveryImageItem } | null) => {
        if (active && data?.item) setApod(data.item);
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
          <Telescope className="h-4 w-4 text-cyan-300" />
          Today&apos;s NASA APOD
        </h2>
        <Link
          href="/discoveries"
          className="text-xs text-cyan-300 hover:underline"
        >
          Open Center →
        </Link>
      </div>
      {apod ? (
        <div className="mt-3 space-y-2">
          <p className="text-sm font-medium text-white">{apod.title}</p>
          <p className="line-clamp-2 text-xs text-slate-400">
            {apod.description}
          </p>
        </div>
      ) : (
        <p className="mt-3 text-xs text-slate-400">
          Loading Astronomy Picture of the Day...
        </p>
      )}
    </GlassPanel>
  );
}
