"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";

interface SavedImageEntry {
  id: string;
  astronomyImage: {
    id: string;
    title: string;
    imageUrl: string;
    source: string;
  };
}

export function SavedImagesList() {
  const [items, setItems] = useState<SavedImageEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/saved-images")
      .then((res) => (res.ok ? res.json() : { savedImages: [] }))
      .then((data: { savedImages?: SavedImageEntry[] }) => {
        if (active) setItems(data.savedImages ?? []);
      })
      .catch(() => {
        if (active) setItems([]);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleRemove(id: string) {
    const res = await fetch(`/api/saved-images?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  }

  if (!loaded) {
    return (
      <p className="text-xs text-slate-400">
        Loading saved astronomy images...
      </p>
    );
  }

  if (items.length === 0) {
    return (
      <p className="text-xs text-slate-400">No saved astronomy images yet.</p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <GlassPanel key={item.id} className="overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.astronomyImage.imageUrl}
            alt={item.astronomyImage.title}
            className="h-40 w-full object-cover"
          />
          <div className="flex items-center justify-between gap-2 p-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">
                {item.astronomyImage.title}
              </p>
              <p className="text-[11px] text-slate-400">
                {item.astronomyImage.source}
              </p>
            </div>
            <button
              type="button"
              aria-label={`Remove ${item.astronomyImage.title}`}
              onClick={() => handleRemove(item.id)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-red-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </GlassPanel>
      ))}
    </div>
  );
}
