"use client";

import dynamic from "next/dynamic";

const SpaceCanvas = dynamic(
  () => import("./SpaceCanvas").then((mod) => mod.SpaceCanvas),
  { ssr: false }
);

const SolarSystemScene = dynamic(
  () => import("./SolarSystemScene").then((mod) => mod.SolarSystemScene),
  { ssr: false }
);

export function HeroSolarPreview() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-70"
    >
      <SpaceCanvas cameraPosition={[0, 14, 34]} fov={45}>
        <SolarSystemScene interactive={false} />
      </SpaceCanvas>
    </div>
  );
}
