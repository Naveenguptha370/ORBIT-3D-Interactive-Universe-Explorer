import type { Metadata } from "next";
import { SolarSystemExplorer } from "@/components/solar-system/SolarSystemExplorer";

export const metadata: Metadata = {
  title: "3D Solar System Explorer",
  description:
    "Explore the Sun and all eight planets in an interactive 3D simulation with orbital paths, focus mode, and verified NASA planetary telemetry.",
};

export default function ExplorePage() {
  return <SolarSystemExplorer />;
}
