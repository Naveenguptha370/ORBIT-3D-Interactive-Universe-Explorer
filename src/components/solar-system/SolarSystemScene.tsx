"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { VERIFIED_PLANETS, type PlanetRecord } from "@/data/planets";
import { useOrbitStore } from "@/store/useOrbitStore";
import { Starfield } from "./Starfield";
import { solarFragmentShader, solarVertexShader } from "./shaders/solarShader";
import {
  atmosphereFragmentShader,
  atmosphereVertexShader,
} from "./shaders/atmosphereShader";

function SunMesh() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const isPlaying = useOrbitStore((s) => s.isPlaying);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCoreColor: { value: new THREE.Color("#fde047") },
      uCoronaColor: { value: new THREE.Color("#f97316") },
    }),
    []
  );

  useFrame((_, delta) => {
    if (matRef.current?.uniforms.uTime && isPlaying && !reducedMotion) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <group>
      <pointLight intensity={3.2} distance={180} decay={0.4} color="#fff7ed" />
      <mesh>
        <sphereGeometry args={[2.6, 48, 48]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={solarVertexShader}
          fragmentShader={solarFragmentShader}
          uniforms={uniforms}
        />
      </mesh>
      <mesh scale={1.18}>
        <sphereGeometry args={[2.6, 32, 32]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          uniforms={{
            uColor: { value: new THREE.Color("#fb923c") },
            uIntensity: { value: 0.75 },
            uPower: { value: 2.5 },
          }}
          transparent
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function OrbitPath({
  radius,
  accentColor,
}: {
  radius: number;
  accentColor: string;
}) {
  const points = useMemo(() => {
    const pts: [number, number, number][] = [];
    const segments = 96;
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      pts.push([Math.cos(angle) * radius, 0, Math.sin(angle) * radius]);
    }
    return pts;
  }, [radius]);

  return (
    <Line
      points={points}
      color={accentColor}
      lineWidth={1}
      transparent
      opacity={0.22}
    />
  );
}

interface PlanetNodeProps {
  planet: PlanetRecord;
  planetPositionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}

function PlanetNode({ planet, planetPositionsRef }: PlanetNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(planet.orderFromSun * 0.85);

  const isPlaying = useOrbitStore((s) => s.isPlaying);
  const simulationSpeed = useOrbitStore((s) => s.simulationSpeed);
  const selectedPlanetSlug = useOrbitStore((s) => s.selectedPlanetSlug);
  const showLabels = useOrbitStore((s) => s.showLabels);
  const showOrbitPaths = useOrbitStore((s) => s.showOrbitPaths);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);
  const selectPlanet = useOrbitStore((s) => s.selectPlanet);

  const isSelected = selectedPlanetSlug === planet.slug;

  useFrame((_, delta) => {
    const step = isPlaying && !reducedMotion ? delta * simulationSpeed : 0;
    angleRef.current += step * planet.visualOrbitSpeed * 0.25;

    const x = Math.cos(angleRef.current) * planet.visualOrbitRadius;
    const z = Math.sin(angleRef.current) * planet.visualOrbitRadius;

    if (groupRef.current) {
      groupRef.current.position.set(x, 0, z);
    }
    if (meshRef.current && step > 0) {
      meshRef.current.rotation.y += step * 0.8;
    }

    planetPositionsRef.current[planet.slug] = new THREE.Vector3(x, 0, z);
  });

  const tiltRadians = THREE.MathUtils.degToRad(planet.axialTiltDeg);

  return (
    <>
      {showOrbitPaths && (
        <OrbitPath
          radius={planet.visualOrbitRadius}
          accentColor={planet.accentColor}
        />
      )}
      <group
        ref={groupRef}
        position={[
          Math.cos(planet.orderFromSun * 0.85) * planet.visualOrbitRadius,
          0,
          Math.sin(planet.orderFromSun * 0.85) * planet.visualOrbitRadius,
        ]}
      >
        <group rotation={[0, 0, tiltRadians]}>
          <mesh
            ref={meshRef}
            onClick={(e) => {
              e.stopPropagation();
              selectPlanet(planet.slug);
            }}
          >
            <sphereGeometry args={[planet.visualRadius, 36, 36]} />
            <meshStandardMaterial
              color={planet.accentColor}
              roughness={0.65}
              metalness={0.1}
              emissive={isSelected ? planet.accentColor : "#000000"}
              emissiveIntensity={isSelected ? 0.25 : 0}
            />
          </mesh>

          {planet.slug === "earth" && (
            <mesh scale={1.12}>
              <sphereGeometry args={[planet.visualRadius, 24, 24]} />
              <shaderMaterial
                vertexShader={atmosphereVertexShader}
                fragmentShader={atmosphereFragmentShader}
                uniforms={{
                  uColor: { value: new THREE.Color("#38bdf8") },
                  uIntensity: { value: 0.7 },
                  uPower: { value: 3.0 },
                }}
                transparent
                blending={THREE.AdditiveBlending}
                side={THREE.BackSide}
                depthWrite={false}
              />
            </mesh>
          )}

          {(planet.slug === "saturn" || planet.slug === "uranus") && (
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry
                args={[
                  planet.visualRadius * 1.35,
                  planet.visualRadius *
                    (planet.slug === "saturn" ? 2.25 : 1.75),
                  64,
                ]}
              />
              <meshStandardMaterial
                color={planet.slug === "saturn" ? "#fde68a" : "#67e8f9"}
                side={THREE.DoubleSide}
                transparent
                opacity={planet.slug === "saturn" ? 0.65 : 0.35}
              />
            </mesh>
          )}
        </group>

        {showLabels && (
          <Html
            position={[0, planet.visualRadius + 0.65, 0]}
            center
            distanceFactor={26}
          >
            <button
              type="button"
              onClick={() => selectPlanet(planet.slug)}
              className={`rounded-full border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap backdrop-blur-md transition ${
                isSelected
                  ? "border-cyan-300 bg-cyan-500/30 text-white"
                  : "border-white/15 bg-[#020612]/75 text-slate-200 hover:border-cyan-400/50"
              }`}
            >
              {planet.name}
            </button>
          </Html>
        )}
      </group>
    </>
  );
}

function CameraRig({
  planetPositionsRef,
}: {
  planetPositionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const selectedPlanetSlug = useOrbitStore((s) => s.selectedPlanetSlug);
  const focusMode = useOrbitStore((s) => s.focusMode);
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const desiredCam = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    if (!controlsRef.current) return;

    if (focusMode && selectedPlanetSlug) {
      const pos = planetPositionsRef.current[selectedPlanetSlug];
      const planet = VERIFIED_PLANETS.find(
        (p) => p.slug === selectedPlanetSlug
      );
      if (pos && planet) {
        targetVec.copy(pos);
        controlsRef.current.target.lerp(targetVec, Math.min(1, delta * 4));
        const offset = planet.visualRadius * 4.5 + 2.5;
        desiredCam.set(pos.x + offset, pos.y + offset * 0.55, pos.z + offset);
        camera.position.lerp(desiredCam, Math.min(1, delta * 2.5));
      }
    }
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.06}
      minDistance={3}
      maxDistance={120}
    />
  );
}

export function SolarSystemScene({
  interactive = true,
}: {
  interactive?: boolean;
}) {
  const planetPositionsRef = useRef<Record<string, THREE.Vector3>>({});

  return (
    <>
      <Starfield count={interactive ? 2800 : 1800} />
      <SunMesh />
      {VERIFIED_PLANETS.map((planet) => (
        <PlanetNode
          key={planet.slug}
          planet={planet}
          planetPositionsRef={planetPositionsRef}
        />
      ))}
      {interactive && <CameraRig planetPositionsRef={planetPositionsRef} />}
    </>
  );
}
