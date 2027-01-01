import { NextResponse } from "next/server";
import { fetchCodolioProfile } from "@/lib/codolio";

export const dynamic = "force-dynamic";

export async function GET() {
  // Backend-enforced daily refresh: only fetches Codolio if last snapshot date != today.
  const data = await fetchCodolioProfile();
  if (!data) {
    return NextResponse.json(
      { error: "Unable to load Codolio snapshot right now." },
      { status: 502 }
    );
  }
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
