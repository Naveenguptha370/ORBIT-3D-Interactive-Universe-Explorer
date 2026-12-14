import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/database/prisma";
import { getSessionUser } from "@/lib/auth/session";
import { isValidPostgresUrl } from "@/lib/validation/env";

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(60),
});

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isValidPostgresUrl(process.env.DATABASE_URL)) {
    return NextResponse.json({
      profile: {
        id: user.userId,
        email: user.email,
        name: user.name,
        stats: { favorites: 0, savedImages: 0, explorations: 0 },
      },
    });
  }

  try {
    const dbUser = await prisma.user.findUnique({
      where: { id: user.userId },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        _count: {
          select: {
            favorites: true,
            savedImages: true,
            explorationHistory: true,
          },
        },
      },
    });
    return NextResponse.json({ profile: dbUser });
  } catch {
    return NextResponse.json(
      { error: "Unable to load profile." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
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
  const parsed = updateProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid profile update" },
      { status: 400 }
    );
  }

  try {
    const updated = await prisma.user.update({
      where: { id: user.userId },
      data: { name: parsed.data.name },
      select: { id: true, email: true, name: true },
    });
    return NextResponse.json({ profile: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500 }
    );
  }
}
