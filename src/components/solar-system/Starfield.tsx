"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useOrbitStore } from "@/store/useOrbitStore";

interface StarfieldProps {
  count?: number;
  radius?: number;
}

export function Starfield({ count = 2400, radius = 140 }: StarfieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const lowPerformanceMode = useOrbitStore((s) => s.lowPerformanceMode);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);

  const effectiveCount = lowPerformanceMode ? Math.floor(count / 3) : count;

  const geometry = useMemo(() => {
    const positions = new Float32Array(effectiveCount * 3);
    const colors = new Float32Array(effectiveCount * 3);

    const palette = [
      new THREE.Color("#e2e8f0"),
      new THREE.Color("#bae6fd"),
      new THREE.Color("#ddd6fe"),
      new THREE.Color("#fef3c7"),
    ];

    for (let i = 0; i < effectiveCount; i++) {
      // Deterministic pseudo-random distribution using golden ratio spiral
      const u = ((i * 0.61803398875) % 1) * 2 - 1;
      const theta = i * 2.399963229728653;
      const r = radius * (0.55 + ((i * 0.381966) % 0.45));
      const sinPhi = Math.sqrt(Math.max(0, 1 - u * u));

      positions[i * 3] = r * sinPhi * Math.cos(theta);
      positions[i * 3 + 1] = r * u;
      positions[i * 3 + 2] = r * sinPhi * Math.sin(theta);

      const c = palette[i % palette.length] ?? palette[0]!;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [effectiveCount, radius]);

  useFrame((_, delta) => {
    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.rotation.y += delta * 0.008;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.38}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
