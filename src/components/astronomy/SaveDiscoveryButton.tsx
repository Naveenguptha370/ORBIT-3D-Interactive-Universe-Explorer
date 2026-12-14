"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";

interface SaveDiscoveryButtonProps {
  externalId: string;
  title: string;
  description: string;
  imageUrl: string;
  captureDate?: string;
  attribution?: string;
  source?: string;
}

export function SaveDiscoveryButton(props: SaveDiscoveryButtonProps) {
  const [saved, setSaved] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function handleSave() {
    setMsg(null);
    try {
      const res = await fetch("/api/saved-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(props),
      });
      if (res.status === 401) {
        setMsg("Sign in to save images.");
        return;
      }
      if (res.ok) {
        setSaved(true);
        setMsg("Saved to Favorites!");
      } else {
        setMsg("Unable to save image.");
      }
    } catch {
      setMsg("Network error.");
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
            ? "border-cyan-400 bg-cyan-500/25 text-cyan-200"
            : "border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400/50"
        }`}
      >
        <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-cyan-300" : ""}`} />
        {saved ? "Saved" : "Save Image"}
      </button>
      {msg && <span className="text-xs text-cyan-300">{msg}</span>}
    </div>
  );
}
