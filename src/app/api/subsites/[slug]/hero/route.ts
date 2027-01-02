import { NextResponse } from "next/server";
import { extractSubsiteHeroImage, listSubsiteSlugs } from "@/lib/subsites";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return listSubsiteSlugs()
    .filter((slug) => extractSubsiteHeroImage(slug) !== null)
    .map((slug) => ({ slug }));
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const img = extractSubsiteHeroImage(slug);
  if (!img) {
    return new NextResponse("Not Found", { status: 404 });
  }
  return new NextResponse(new Uint8Array(img.buffer), {
    status: 200,
    headers: {
      "Content-Type": img.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
