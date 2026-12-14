import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/database/prisma";
import { getSessionUser } from "@/lib/auth/session";
import { isValidPostgresUrl } from "@/lib/validation/env";

const historySchema = z.object({
  targetType: z.enum([
    "planet",
    "celestial_object",
    "earth",
    "asteroid",
    "discovery",
  ]),
  targetSlug: z.string().min(1).max(120),
  targetName: z.string().min(1).max(200),
});

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isValidPostgresUrl(process.env.DATABASE_URL)) {
    return NextResponse.json({ history: [] });
  }

  try {
    const history = await prisma.explorationHistory.findMany({
      where: { userId: user.userId },
      orderBy: { visitedAt: "desc" },
      take: 25,
    });
    return NextResponse.json({ history });
  } catch {
    return NextResponse.json({ history: [] });
  }
}

export async function POST(request: Request) {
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
  const parsed = historySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid history payload" },
      { status: 400 }
    );
  }

  try {
    const entry = await prisma.explorationHistory.create({
      data: {
        userId: user.userId,
        targetType: parsed.data.targetType,
        targetSlug: parsed.data.targetSlug,
        targetName: parsed.data.targetName,
      },
    });
    return NextResponse.json({ entry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to record exploration history." },
      { status: 500 }
    );
  }
}
