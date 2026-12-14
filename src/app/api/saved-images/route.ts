import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/database/prisma";
import { getSessionUser } from "@/lib/auth/session";
import { isValidPostgresUrl } from "@/lib/validation/env";

const saveImageSchema = z.object({
  externalId: z.string().min(1),
  title: z.string().min(1).max(300),
  description: z.string().max(4000).default(""),
  imageUrl: z.string().url(),
  captureDate: z.string().optional(),
  attribution: z.string().optional(),
  source: z.string().default("NASA Image Archive"),
});

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isValidPostgresUrl(process.env.DATABASE_URL)) {
    return NextResponse.json({ savedImages: [] });
  }

  try {
    const savedImages = await prisma.savedImage.findMany({
      where: { userId: user.userId },
      include: { astronomyImage: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ savedImages });
  } catch {
    return NextResponse.json({ savedImages: [] });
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
  const parsed = saveImageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid image payload" },
      { status: 400 }
    );
  }

  try {
    const img = await prisma.astronomyImage.upsert({
      where: { externalId: parsed.data.externalId },
      update: {
        title: parsed.data.title,
        imageUrl: parsed.data.imageUrl,
      },
      create: {
        externalId: parsed.data.externalId,
        title: parsed.data.title,
        description: parsed.data.description,
        imageUrl: parsed.data.imageUrl,
        captureDate: parsed.data.captureDate
          ? new Date(parsed.data.captureDate)
          : new Date(),
        attribution: parsed.data.attribution ?? "NASA",
        source: parsed.data.source,
      },
    });

    const saved = await prisma.savedImage.upsert({
      where: {
        userId_astronomyImageId: {
          userId: user.userId,
          astronomyImageId: img.id,
        },
      },
      update: {},
      create: {
        userId: user.userId,
        astronomyImageId: img.id,
      },
    });

    return NextResponse.json({ saved }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to save image in PostgreSQL." },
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
    return NextResponse.json(
      { error: "Missing saved image id" },
      { status: 400 }
    );
  }

  try {
    await prisma.savedImage.deleteMany({
      where: { id, userId: user.userId },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to delete saved image." },
      { status: 500 }
    );
  }
}
