import { NextResponse } from "next/server";
import { listSubsiteSlugs, readSubsiteHtml } from "@/lib/subsites";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return listSubsiteSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const html = readSubsiteHtml(slug);
  if (html === null) {
    return new NextResponse("Not Found", { status: 404 });
  }
  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
