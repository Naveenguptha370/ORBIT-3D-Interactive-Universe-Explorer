import { type AsteroidEventItem } from "@/lib/api/neows";

export interface AsteroidSummaryStats {
  totalCount: number;
  hazardousCount: number;
  closestApproach: AsteroidEventItem | null;
  largestDiameterKm: number;
}

export function computeAsteroidStats(
  asteroids: AsteroidEventItem[]
): AsteroidSummaryStats {
  if (asteroids.length === 0) {
    return {
      totalCount: 0,
      hazardousCount: 0,
      closestApproach: null,
      largestDiameterKm: 0,
    };
  }

  let hazardousCount = 0;
  let largestDiameterKm = 0;
  let closestApproach: AsteroidEventItem | null = null;

  for (const neo of asteroids) {
    if (neo.isPotentiallyHazardous) hazardousCount += 1;
    if (neo.estimatedDiameterMaxKm > largestDiameterKm) {
      largestDiameterKm = neo.estimatedDiameterMaxKm;
    }
    if (
      !closestApproach ||
      neo.missDistanceKm < closestApproach.missDistanceKm
    ) {
      closestApproach = neo;
    }
  }

  return {
    totalCount: asteroids.length,
    hazardousCount,
    closestApproach,
    largestDiameterKm,
  };
}
