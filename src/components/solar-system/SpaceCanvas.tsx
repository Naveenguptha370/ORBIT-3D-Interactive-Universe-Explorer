"use client";

import { Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { useOrbitStore } from "@/store/useOrbitStore";

interface SpaceCanvasProps {
  children: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
}

export function SpaceCanvas({
  children,
  cameraPosition = [0, 18, 42],
  fov = 48,
  className = "h-full w-full",
}: SpaceCanvasProps) {
  const lowPerformanceMode = useOrbitStore((s) => s.lowPerformanceMode);

  return (
    <div className={`relative ${className}`}>
      <Canvas
        dpr={lowPerformanceMode ? [1, 1] : [1, 2]}
        camera={{ position: cameraPosition, fov, near: 0.1, far: 400 }}
        gl={{
          antialias: !lowPerformanceMode,
          powerPreference: "high-performance",
        }}
      >
        <color attach="background" args={["#020612"]} />
        <ambientLight intensity={0.22} />
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
