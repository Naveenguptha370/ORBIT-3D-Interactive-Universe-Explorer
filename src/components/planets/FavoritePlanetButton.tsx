"use client";

import { useState } from "react";
import { Heart } from "lucide-react";

export function FavoritePlanetButton({
  planetSlug,
  planetName,
}: {
  planetSlug: string;
  planetName: string;
}) {
  const [saved, setSaved] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  async function handleSave() {
    setStatusMsg(null);
    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planetSlug }),
      });
      if (res.status === 401) {
        setStatusMsg("Sign in to save favorites.");
        return;
      }
      if (res.ok) {
        setSaved(true);
        setStatusMsg(`${planetName} saved!`);
      } else {
        setStatusMsg("Could not save favorite.");
      }
    } catch {
      setStatusMsg("Network error.");
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleSave}
        aria-pressed={saved}
        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
          saved
            ? "border-purple-400 bg-purple-500/25 text-purple-200"
            : "border-white/15 bg-white/5 text-slate-200 hover:border-purple-400/50"
        }`}
      >
        <Heart className={`h-3.5 w-3.5 ${saved ? "fill-purple-300" : ""}`} />
        {saved ? "Saved" : "Save Planet"}
      </button>
      {statusMsg && <span className="text-xs text-cyan-300">{statusMsg}</span>}
    </div>
  );
}
