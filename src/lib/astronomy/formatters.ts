const KM_PER_AU = 149_597_870.7;
const KM_PER_LUNAR_DISTANCE = 384_400;

export function auToKilometers(au: number): number {
  return au * KM_PER_AU;
}

export function kmToLunarDistances(km: number): number {
  return km / KM_PER_LUNAR_DISTANCE;
}

export function celsiusToKelvin(celsius: number): number {
  return Number((celsius + 273.15).toFixed(2));
}

export function formatOrbitalPeriod(days: number): string {
  if (days < 365.25) {
    return `${days.toFixed(1)} Earth days`;
  }
  const years = days / 365.25;
  return `${years.toFixed(2)} Earth years`;
}
