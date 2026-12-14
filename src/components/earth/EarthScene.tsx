"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useOrbitStore } from "@/store/useOrbitStore";
import { Starfield } from "@/components/solar-system/Starfield";
import {
  atmosphereFragmentShader,
  atmosphereVertexShader,
} from "@/components/solar-system/shaders/atmosphereShader";

const earthDayNightVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldNormal;
  varying vec3 vPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const earthDayNightFragmentShader = /* glsl */ `
  uniform vec3 uSunDirection;
  uniform float uShowNightLights;

  varying vec3 vNormal;
  varying vec3 vWorldNormal;
  varying vec3 vPosition;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.1, 0.1));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 p = normalize(vPosition) * 3.2;
    float continent = noise(p) * 0.65 + noise(p * 2.4) * 0.35;
    float isLand = smoothstep(0.49, 0.54, continent);

    vec3 oceanColor = vec3(0.04, 0.22, 0.48);
    vec3 landColor = mix(vec3(0.11, 0.36, 0.2), vec3(0.45, 0.42, 0.28), smoothstep(0.55, 0.78, continent));
    vec3 polarIce = vec3(0.88, 0.94, 0.99);
    float lat = abs(normalize(vPosition).y);
    vec3 daySurface = mix(mix(oceanColor, landColor, isLand), polarIce, smoothstep(0.78, 0.92, lat));

    float sunDot = dot(normalize(vWorldNormal), normalize(uSunDirection));
    float dayFactor = smoothstep(-0.15, 0.22, sunDot);

    vec3 nightBase = daySurface * 0.08;
    float citySpark = step(0.73, noise(p * 8.0)) * isLand * (1.0 - dayFactor) * uShowNightLights;
    vec3 nightLights = vec3(1.0, 0.78, 0.35) * citySpark * 0.9;

    vec3 finalColor = mix(nightBase + nightLights, daySurface * (0.35 + 0.85 * max(sunDot, 0.0)), dayFactor);
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

interface EarthSceneProps {
  showClouds: boolean;
  showMoon: boolean;
  showNightLights: boolean;
  isRotating: boolean;
}

export function EarthScene({
  showClouds,
  showMoon,
  showNightLights,
  isRotating,
}: EarthSceneProps) {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const moonGroupRef = useRef<THREE.Group>(null);
  const moonAngleRef = useRef(0.6);
  const reducedMotion = useOrbitStore((s) => s.reducedMotion);

  const earthUniforms = useMemo(
    () => ({
      uSunDirection: { value: new THREE.Vector3(1, 0.25, 0.6).normalize() },
      uShowNightLights: { value: showNightLights ? 1.0 : 0.0 },
    }),
    [showNightLights]
  );

  useFrame((_, delta) => {
    const active = isRotating && !reducedMotion;
    if (active) {
      if (earthRef.current) earthRef.current.rotation.y += delta * 0.18;
      if (cloudsRef.current) cloudsRef.current.rotation.y += delta * 0.23;
      moonAngleRef.current += delta * 0.32;
    }

    if (moonGroupRef.current) {
      moonGroupRef.current.position.set(
        Math.cos(moonAngleRef.current) * 6.2,
        Math.sin(moonAngleRef.current * 0.5) * 0.45,
        Math.sin(moonAngleRef.current) * 6.2
      );
    }
  });

  return (
    <>
      <Starfield count={2000} radius={90} />
      <directionalLight position={[10, 3, 6]} intensity={2.2} color="#fff7ed" />

      <group rotation={[0, 0, THREE.MathUtils.degToRad(23.44)]}>
        <mesh ref={earthRef}>
          <sphereGeometry args={[2.3, 64, 64]} />
          <shaderMaterial
            vertexShader={earthDayNightVertexShader}
            fragmentShader={earthDayNightFragmentShader}
            uniforms={earthUniforms}
          />
        </mesh>

        {showClouds && (
          <mesh ref={cloudsRef} scale={1.022}>
            <sphereGeometry args={[2.3, 48, 48]} />
            <meshStandardMaterial
              color="#f8fafc"
              transparent
              opacity={0.18}
              roughness={0.9}
              wireframe={false}
            />
          </mesh>
        )}

        <mesh scale={1.12}>
          <sphereGeometry args={[2.3, 40, 40]} />
          <shaderMaterial
            vertexShader={atmosphereVertexShader}
            fragmentShader={atmosphereFragmentShader}
            uniforms={{
              uColor: { value: new THREE.Color("#38bdf8") },
              uIntensity: { value: 0.85 },
              uPower: { value: 3.2 },
            }}
            transparent
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {showMoon && (
        <group ref={moonGroupRef} position={[6.2, 0, 0]}>
          <mesh>
            <sphereGeometry args={[0.55, 32, 32]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
          </mesh>
          <Html position={[0, 0.85, 0]} center>
            <span className="rounded-full border border-white/15 bg-[#020612]/80 px-2 py-0.5 text-[11px] text-slate-200 backdrop-blur">
              Moon
            </span>
          </Html>
        </group>
      )}

      <OrbitControls
        enableDamping
        dampingFactor={0.06}
        minDistance={4}
        maxDistance={18}
      />
    </>
  );
}
