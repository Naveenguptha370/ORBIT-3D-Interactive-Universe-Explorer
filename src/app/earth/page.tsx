import type { Metadata } from "next";
import { EarthExplorer } from "@/components/earth/EarthExplorer";

export const metadata: Metadata = {
  title: "Earth Explorer",
  description:
    "Interactive 3D Earth with day and night shader, atmospheric glow, cloud layer, and Moon visualization.",
};

export default function EarthPage() {
  return <EarthExplorer />;
}
