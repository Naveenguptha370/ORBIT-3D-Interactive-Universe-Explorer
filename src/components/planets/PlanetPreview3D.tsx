"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useOrbitStore } from "@/store/useOrbitStore";
import { Starfield } from "@/components/solar-system/Starfield";

const SpaceCanvas = dynamic(
  () =>
    import("@/components/solar-system/SpaceCanvas").then(
      (mod) => mod.SpaceCanvas
    ),
  { ssr: false }
);

function PlanetSphere({
  accentColor,
  hasRings,
  slug,
  axialTiltDeg,
}: {
  accentColor: string;
  hasRings: boolean;
  slug: string;
  axialTiltDeg: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);

  useFrame((_, delta) => {
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y += delta * 0.25;
    }
  });

  const tilt = THREE.MathUtils.degToRad(axialTiltDeg);

  return (
    <group rotation={[0, 0, tilt]}>
      <directionalLight position={[6, 4, 6]} intensity={2.1} color="#fff7ed" />
      <mesh ref={meshRef}>
        <sphereGeometry args={[2.1, 48, 48]} />
        <meshStandardMaterial
          color={accentColor}
          roughness={0.6}
          metalness={0.12}
        />
      </mesh>
      {hasRings && (slug === "saturn" || slug === "uranus") && (
        <mesh rotation={[Math.PI / 2.2, 0, 0]}>
          <ringGeometry args={[2.7, slug === "saturn" ? 4.4 : 3.5, 64]} />
          <meshStandardMaterial
            color={slug === "saturn" ? "#fde68a" : "#67e8f9"}
            side={THREE.DoubleSide}
            transparent
            opacity={slug === "saturn" ? 0.65 : 0.35}
          />
        </mesh>
      )}
    </group>
  );
}

export function PlanetPreview3D({
  accentColor,
  hasRings,
  slug,
  axialTiltDeg,
}: {
  accentColor: string;
  hasRings: boolean;
  slug: string;
  axialTiltDeg: number;
}) {
  return (
    <div className="h-72 w-full overflow-hidden rounded-2xl border border-cyan-500/20 bg-[#020612] sm:h-96">
      <SpaceCanvas cameraPosition={[0, 1.8, 7.5]} fov={42}>
        <Starfield count={900} radius={60} />
        <PlanetSphere
          accentColor={accentColor}
          hasRings={hasRings}
          slug={slug}
          axialTiltDeg={axialTiltDeg}
        />
        <OrbitControls enablePan={false} minDistance={4} maxDistance={14} />
      </SpaceCanvas>
    </div>
  );
}
