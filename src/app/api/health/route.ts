import { NextResponse } from "next/server";
import { prisma } from "@/lib/database/prisma";
import { isValidDatabaseUrl } from "@/lib/validation/env";

export async function GET() {
  const sqliteConfigured = isValidDatabaseUrl(process.env.DATABASE_URL);
  let databaseStatus: "connected" | "not_configured" | "unreachable" =
    sqliteConfigured ? "unreachable" : "not_configured";

  if (sqliteConfigured) {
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
        provider: "sqlite",
        configured: sqliteConfigured,
        status: databaseStatus,
      },
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
