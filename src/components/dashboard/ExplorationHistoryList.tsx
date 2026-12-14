"use client";

import { useEffect, useState } from "react";
import { History } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";

interface HistoryEntry {
  id: string;
  targetType: string;
  targetName: string;
  visitedAt: string;
}

export function ExplorationHistoryList() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/history")
      .then((res) => (res.ok ? res.json() : { history: [] }))
      .then((data: { history?: HistoryEntry[] }) => {
        if (active) setEntries(data.history ?? []);
      })
      .catch(() => {
        if (active) setEntries([]);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!loaded) {
    return (
      <p className="text-xs text-slate-400">Loading exploration history...</p>
    );
  }

  if (entries.length === 0) {
    return (
      <p className="text-xs text-slate-400">
        No exploration history recorded yet.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {entries.slice(0, 8).map((entry) => (
        <GlassPanel
          key={entry.id}
          className="flex items-center justify-between px-4 py-2.5 text-xs"
        >
          <span className="flex items-center gap-2 font-medium text-white">
            <History className="h-3.5 w-3.5 text-cyan-300" />
            {entry.targetName}
          </span>
          <span className="text-slate-400 uppercase">{entry.targetType}</span>
        </GlassPanel>
      ))}
    </div>
  );
}
