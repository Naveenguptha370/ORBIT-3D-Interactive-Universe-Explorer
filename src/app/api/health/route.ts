import { NextResponse } from "next/server";

export async function GET() {
  const isDatabaseConfigured = Boolean(process.env.DATABASE_URL);

  return NextResponse.json(
    {
      status: "ok",
      service: "orbit",
      tagline: "Explore Beyond Imagination.",
      database: {
        provider: "postgresql",
        configured: isDatabaseConfigured,
      },
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
