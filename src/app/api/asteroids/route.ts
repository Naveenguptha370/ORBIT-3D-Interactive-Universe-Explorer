import { NextResponse } from "next/server";
import { z } from "zod";
import { fetchNearEarthAsteroids } from "@/lib/api/neows";

const querySchema = z.object({
  start_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  end_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  hazardous: z.enum(["all", "true", "false"]).default("all"),
  q: z.string().trim().max(80).default(""),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = querySchema.safeParse({
    start_date: searchParams.get("start_date") ?? undefined,
    end_date: searchParams.get("end_date") ?? undefined,
    hazardous: searchParams.get("hazardous") ?? "all",
    q: searchParams.get("q") ?? "",
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid asteroid query parameters" },
      { status: 400 }
    );
  }

  const today = new Date();
  const startDate = parsed.data.start_date ?? today.toISOString().slice(0, 10);
  const endObj = new Date(startDate);
  endObj.setDate(endObj.getDate() + 3);
  const endDate = parsed.data.end_date ?? endObj.toISOString().slice(0, 10);

  const result = await fetchNearEarthAsteroids(startDate, endDate);

  const filtered = result.asteroids.filter((neo) => {
    const matchesHazard =
      parsed.data.hazardous === "all" ||
      (parsed.data.hazardous === "true" && neo.isPotentiallyHazardous) ||
      (parsed.data.hazardous === "false" && !neo.isPotentiallyHazardous);
    const matchesQuery =
      parsed.data.q === "" ||
      neo.name.toLowerCase().includes(parsed.data.q.toLowerCase()) ||
      neo.neoReferenceId.includes(parsed.data.q);
    return matchesHazard && matchesQuery;
  });

  return NextResponse.json({
    startDate,
    endDate,
    source: result.source,
    error: result.error,
    count: filtered.length,
    asteroids: filtered,
  });
}
