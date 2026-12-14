import { NextResponse } from "next/server";
import { fetchNasaApod } from "@/lib/api/nasa";

export async function GET() {
  const result = await fetchNasaApod();
  if (!result.item) {
    return NextResponse.json(
      { error: result.error ?? "Unable to load APOD" },
      { status: 502 }
    );
  }
  return NextResponse.json(result);
}
