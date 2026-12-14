import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import { getSessionUser } from "@/lib/auth/session";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Badge } from "@/components/ui/Badge";
import { SavedImagesList } from "@/components/dashboard/SavedImagesList";

export const metadata: Metadata = {
  title: "Favorites",
  description: "Your saved planets, celestial objects, and astronomy images.",
};

export default async function FavoritesPage() {
  const user = await getSessionUser();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Badge variant="purple">Personal Collection</Badge>
      <h1 className="mt-3 font-[family-name:var(--font-orbitron)] text-3xl font-bold text-white">
        Saved Favorites
      </h1>
      <p className="mt-2 text-sm text-slate-300">
        Bookmark planets, moons, and NASA imagery to revisit them quickly.
      </p>

      {user ? (
        <div className="mt-8 space-y-6">
          <GlassPanel glow className="p-6">
            <p className="text-sm text-slate-300">
              Signed in as <strong>{user.email}</strong>. Explore{" "}
              <Link href="/planets" className="text-cyan-300 hover:underline">
                Planets
              </Link>{" "}
              or{" "}
              <Link
                href="/discoveries"
                className="text-cyan-300 hover:underline"
              >
                Discoveries
              </Link>{" "}
              to add more items to your SQLite favorites collection.
            </p>
          </GlassPanel>
          <SavedImagesList />
        </div>
      ) : (
        <GlassPanel glow className="mt-8 p-8 text-center">
          <Heart className="mx-auto h-8 w-8 text-purple-300" />
          <div className="mt-3 space-y-4">
            <p className="text-sm text-slate-300">
              Sign in to save favorite planets and astronomy discoveries to your
              SQLite profile.
            </p>
            <Link
              href="/login"
              className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-500/15 px-6 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
            >
              Sign In to Continue
            </Link>
          </div>
        </GlassPanel>
      )}
    </div>
  );
}
