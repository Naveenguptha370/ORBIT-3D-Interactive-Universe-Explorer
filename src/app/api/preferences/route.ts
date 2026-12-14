import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/database/prisma";
import { getSessionUser } from "@/lib/auth/session";
import { isValidPostgresUrl } from "@/lib/validation/env";

const preferencesSchema = z.object({
  theme: z.enum(["deep-space", "nebula-violet", "solar-amber"]).optional(),
  reducedMotion: z.boolean().optional(),
  lowPerformance: z.boolean().optional(),
  soundEnabled: z.boolean().optional(),
  highContrast: z.boolean().optional(),
  showPlanetLabels: z.boolean().optional(),
  defaultSimSpeed: z.number().min(0.1).max(5).optional(),
});

export async function GET() {
  const user = await getSessionUser();
  if (!user || !isValidPostgresUrl(process.env.DATABASE_URL)) {
    return NextResponse.json({
      preference: {
        theme: "deep-space",
        reducedMotion: false,
        lowPerformance: false,
        soundEnabled: false,
        highContrast: false,
        showPlanetLabels: true,
        defaultSimSpeed: 1.0,
      },
    });
  }

  try {
    const preference = await prisma.userPreference.findUnique({
      where: { userId: user.userId },
    });
    return NextResponse.json({ preference });
  } catch {
    return NextResponse.json({ preference: null });
  }
}

export async function PUT(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isValidPostgresUrl(process.env.DATABASE_URL)) {
    return NextResponse.json(
      { error: "PostgreSQL database is not configured." },
      { status: 503 }
    );
  }

  const body = (await request.json().catch(() => null)) as unknown;
  const parsed = preferencesSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid preferences payload" },
      { status: 400 }
    );
  }

  try {
    const preference = await prisma.userPreference.upsert({
      where: { userId: user.userId },
      update: parsed.data,
      create: { userId: user.userId, ...parsed.data },
    });
    return NextResponse.json({ preference });
  } catch {
    return NextResponse.json(
      { error: "Failed to save preferences" },
      { status: 500 }
    );
  }
}
