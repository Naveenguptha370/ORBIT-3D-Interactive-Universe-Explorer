import type { Metadata } from "next";
import { EarthExplorer } from "@/components/earth/EarthExplorer";
import { ExplorationLogger } from "@/components/layout/ExplorationLogger";

export const metadata: Metadata = {
  title: "Earth Explorer",
  description:
    "Interactive 3D Earth with day and night shader, atmospheric glow, cloud layer, and Moon visualization.",
};

export default function EarthPage() {
  return (
    <>
      <ExplorationLogger
        targetType="earth"
        targetSlug="earth"
        targetName="Earth Explorer"
      />
      <EarthExplorer />
    </>
  );
}
