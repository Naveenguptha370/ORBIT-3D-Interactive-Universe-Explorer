import { NextResponse } from "next/server";
import { searchNasaImages } from "@/lib/api/nasa";
import { paginationSchema } from "@/lib/validation/common";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "nebula").trim() || "nebula";
  const pageParsed = paginationSchema.safeParse({
    page: searchParams.get("page") ?? "1",
    limit: "18",
  });

  const page = pageParsed.success ? pageParsed.data.page : 1;
  const result = await searchNasaImages(query, page);

  if (result.error && result.items.length === 0) {
    return NextResponse.json(
      { error: result.error, items: [] },
      { status: 502 }
    );
  }

  return NextResponse.json({ query, page, items: result.items });
}
