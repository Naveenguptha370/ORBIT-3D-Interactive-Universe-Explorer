"use client";

import { useEffect, useState } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";

export function ProfileSettingsCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/profile")
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: { profile?: { name?: string | null; email?: string } } | null
        ) => {
          if (!active || !data?.profile) return;
          setName(data.profile.name ?? "");
          setEmail(data.profile.email ?? null);
        }
      )
      .catch(() => {
        // Unauthenticated
      });
    return () => {
      active = false;
    };
  }, []);

  if (!email) {
    return (
      <GlassPanel className="p-5">
        <h2 className="text-sm font-semibold text-white">Explorer Profile</h2>
        <p className="mt-1 text-xs text-slate-400">
          Sign in to manage your ORBIT display name and profile settings.
        </p>
      </GlassPanel>
    );
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setStatus(res.ok ? "Profile updated." : "Failed to update profile.");
  }

  return (
    <GlassPanel className="p-5">
      <h2 className="text-sm font-semibold text-white">Explorer Profile</h2>
      <p className="mt-0.5 text-xs text-slate-400">Signed in as {email}</p>
      <form onSubmit={handleSave} className="mt-4 flex flex-wrap gap-2">
        <input
          type="text"
          minLength={2}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Display Name"
          className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
        >
          Save Name
        </button>
      </form>
      {status && <p className="mt-2 text-xs text-cyan-300">{status}</p>}
    </GlassPanel>
  );
}
