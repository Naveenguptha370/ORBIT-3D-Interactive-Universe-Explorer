# ORBIT Performance & Accessibility Guide

## 1. 3D Scene Optimization

- All Three.js / React Three Fiber canvases (`SolarSystemExplorer`, `EarthExplorer`, `PlanetPreview3D`, `HeroSolarPreview`) are lazy-loaded via `next/dynamic(..., { ssr: false })`.
- `SpaceCanvas` scales `dpr` down to `[1, 1]` and disables antialiasing when **Low-Performance 3D Mode** is enabled in `/settings`.
- `Starfield` reduces particle count by 66% in low-performance mode.

## 2. Reduced Motion & Audio

- `MotionProvider` honors OS `prefers-reduced-motion` and ORBIT's `reducedMotion` toggle.
- `soundEnabled` is strictly `false` by default.
