import { NextResponse } from "next/server";
import { prisma } from "@/lib/database/prisma";
import { isValidPostgresUrl } from "@/lib/validation/env";

export async function GET() {
  const postgresConfigured = isValidPostgresUrl(process.env.DATABASE_URL);
  let databaseStatus: "connected" | "not_configured" | "unreachable" =
    postgresConfigured ? "unreachable" : "not_configured";

  if (postgresConfigured) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      databaseStatus = "connected";
    } catch {
      databaseStatus = "unreachable";
    }
  }

  return NextResponse.json(
    {
      status: "ok",
      service: "orbit",
      tagline: "Explore Beyond Imagination.",
      database: {
        provider: "postgresql",
        configured: postgresConfigured,
        status: databaseStatus,
      },
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
