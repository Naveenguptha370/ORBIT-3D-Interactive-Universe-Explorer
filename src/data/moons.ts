export interface CelestialObjectSeed {
  slug: string;
  name: string;
  objectType: "Moon" | "Dwarf Planet" | "Star";
  parentPlanetSlug: string | null;
  description: string;
  diameterKm: number | null;
  orbitalPeriodDays: number | null;
  distanceFromParentKm: number | null;
  discoveredYear: string | null;
  dataSource: string;
  sourceUrl: string;
}

export const VERIFIED_CELESTIAL_OBJECTS: CelestialObjectSeed[] = [
  {
    slug: "sun",
    name: "The Sun",
    objectType: "Star",
    parentPlanetSlug: null,
    description:
      "A G-type main-sequence star containing 99.86% of the solar system's mass, powering planetary climates through nuclear fusion.",
    diameterKm: 1392700,
    orbitalPeriodDays: null,
    distanceFromParentKm: null,
    discoveredYear: "Prehistoric",
    dataSource: "NASA Sun Fact Sheet",
    sourceUrl: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
  },
  {
    slug: "moon",
    name: "The Moon (Luna)",
    objectType: "Moon",
    parentPlanetSlug: "earth",
    description:
      "Earth's sole natural satellite, stabilizing Earth's axial tilt and driving ocean tides.",
    diameterKm: 3474.8,
    orbitalPeriodDays: 27.32,
    distanceFromParentKm: 384400,
    discoveredYear: "Prehistoric",
    dataSource: "NASA Moon Fact Sheet",
    sourceUrl: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html",
  },
  {
    slug: "phobos",
    name: "Phobos",
    objectType: "Moon",
    parentPlanetSlug: "mars",
    description:
      "The larger and innermost of Mars's two small moons, orbiting Mars faster than Mars rotates.",
    diameterKm: 22.5,
    orbitalPeriodDays: 0.319,
    distanceFromParentKm: 9376,
    discoveredYear: "1877",
    dataSource: "NASA Solar System Exploration",
    sourceUrl: "https://science.nasa.gov/mars/moons/phobos/",
  },
  {
    slug: "europa",
    name: "Europa",
    objectType: "Moon",
    parentPlanetSlug: "jupiter",
    description:
      "An icy Galilean moon of Jupiter harboring a global saltwater ocean beneath its fractured ice shell.",
    diameterKm: 3121.6,
    orbitalPeriodDays: 3.551,
    distanceFromParentKm: 671034,
    discoveredYear: "1610",
    dataSource: "NASA Solar System Exploration",
    sourceUrl: "https://science.nasa.gov/jupiter/moons/europa/",
  },
  {
    slug: "titan",
    name: "Titan",
    objectType: "Moon",
    parentPlanetSlug: "saturn",
    description:
      "Saturn's largest moon and the only moon known to have a dense nitrogen atmosphere and liquid hydrocarbon lakes.",
    diameterKm: 5149.5,
    orbitalPeriodDays: 15.945,
    distanceFromParentKm: 1221870,
    discoveredYear: "1655",
    dataSource: "NASA Solar System Exploration",
    sourceUrl: "https://science.nasa.gov/saturn/moons/titan/",
  },
  {
    slug: "enceladus",
    name: "Enceladus",
    objectType: "Moon",
    parentPlanetSlug: "saturn",
    description:
      "A bright, ice-covered moon of Saturn ejecting water-vapor plumes from a subsurface ocean.",
    diameterKm: 504.2,
    orbitalPeriodDays: 1.37,
    distanceFromParentKm: 237948,
    discoveredYear: "1789",
    dataSource: "NASA Solar System Exploration",
    sourceUrl: "https://science.nasa.gov/saturn/moons/enceladus/",
  },
  {
    slug: "triton",
    name: "Triton",
    objectType: "Moon",
    parentPlanetSlug: "neptune",
    description:
      "Neptune's largest moon, orbiting in retrograde and featuring active nitrogen-ice cryovolcanism.",
    diameterKm: 2706.8,
    orbitalPeriodDays: -5.877,
    distanceFromParentKm: 354759,
    discoveredYear: "1846",
    dataSource: "NASA Solar System Exploration",
    sourceUrl: "https://science.nasa.gov/neptune/moons/triton/",
  },
  {
    slug: "pluto",
    name: "Pluto",
    objectType: "Dwarf Planet",
    parentPlanetSlug: null,
    description:
      "A Kuiper Belt dwarf planet featuring nitrogen-ice glaciers in Sputnik Planitia and five known moons.",
    diameterKm: 2376.6,
    orbitalPeriodDays: 90560,
    distanceFromParentKm: null,
    discoveredYear: "1930",
    dataSource: "NASA Pluto Fact Sheet",
    sourceUrl: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/plutofact.html",
  },
];
