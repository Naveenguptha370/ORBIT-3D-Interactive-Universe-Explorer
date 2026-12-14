import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/database/prisma";
import { getSessionUser } from "@/lib/auth/session";
import { isValidPostgresUrl } from "@/lib/validation/env";

const addFavoriteSchema = z.object({
  planetSlug: z.string().min(1).optional(),
  celestialObjectSlug: z.string().min(1).optional(),
  note: z.string().max(240).optional(),
});

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isValidPostgresUrl(process.env.DATABASE_URL)) {
    return NextResponse.json({ favorites: [] });
  }

  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: user.userId },
      include: { planet: true, celestialObject: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ favorites });
  } catch {
    return NextResponse.json({ favorites: [] });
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
  const parsed = addFavoriteSchema.safeParse(body);
  if (
    !parsed.success ||
    (!parsed.data.planetSlug && !parsed.data.celestialObjectSlug)
  ) {
    return NextResponse.json(
      { error: "Provide planetSlug or celestialObjectSlug" },
      { status: 400 }
    );
  }

  try {
    let planetId: string | undefined;
    let celestialObjectId: string | undefined;

    if (parsed.data.planetSlug) {
      const planet = await prisma.planet.findUnique({
        where: { slug: parsed.data.planetSlug },
      });
      if (!planet) {
        return NextResponse.json(
          { error: "Planet not found" },
          { status: 404 }
        );
      }
      planetId = planet.id;
    }

    if (parsed.data.celestialObjectSlug) {
      const obj = await prisma.celestialObject.findUnique({
        where: { slug: parsed.data.celestialObjectSlug },
      });
      if (!obj) {
        return NextResponse.json(
          { error: "Celestial object not found" },
          { status: 404 }
        );
      }
      celestialObjectId = obj.id;
    }

    const favorite = await prisma.favorite.create({
      data: {
        userId: user.userId,
        planetId,
        celestialObjectId,
        note: parsed.data.note,
      },
    });
    return NextResponse.json({ favorite }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to save favorite" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing favorite id" }, { status: 400 });
  }

  try {
    await prisma.favorite.deleteMany({
      where: { id, userId: user.userId },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to remove favorite" },
      { status: 500 }
    );
  }
}
