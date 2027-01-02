import fs from "node:fs";
import path from "node:path";

export const SUBSITES_DIR = path.join(process.cwd(), "subsites");

export interface SubsiteMeta {
  slug: string;
  href: string;
  title: string;
  h1: string;
  description: string;
  bg: string;
  fg: string;
  accent: string;
  hasHeroImage: boolean;
}

export function listSubsiteSlugs(): string[] {
  if (!fs.existsSync(SUBSITES_DIR)) return [];
  return fs
    .readdirSync(SUBSITES_DIR, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        entry.name.toLowerCase().endsWith(".html") &&
        !entry.name.startsWith(".")
    )
    .map((entry) => entry.name.slice(0, -5))
    .sort();
}

export function readSubsiteHtml(slug: string): string | null {
  const safeSlug = path.basename(slug);
  if (safeSlug !== slug || !listSubsiteSlugs().includes(safeSlug)) {
    return null;
  }
  const filePath = path.join(SUBSITES_DIR, `${safeSlug}.html`);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(path.resolve(SUBSITES_DIR) + path.sep)) {
    return null;
  }
  return fs.readFileSync(resolved, "utf8");
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&nbsp;/g, " ");
}

function findHeroImageMatch(html: string): { mime: string; b64: string } | null {
  const heroIdx = html.search(
    /\.hero-bg|class=["'][^"']*hero|id=["'](?:hero|home|top)["']/i
  );
  const start = heroIdx >= 0 ? heroIdx : 0;
  const searchRegion = html.slice(start);
  const match = searchRegion.match(
    /data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=\s]+)/i
  );
  if (!match) return null;
  const rawType = match[1].toLowerCase();
  const mime = rawType === "jpg" ? "image/jpeg" : `image/${rawType}`;
  const b64 = match[2].replace(/\s+/g, "");
  return { mime, b64 };
}

export function extractSubsiteHeroImage(
  slug: string
): { buffer: Buffer; contentType: string } | null {
  const html = readSubsiteHtml(slug);
  if (!html) return null;
  const found = findHeroImageMatch(html);
  if (!found) return null;
  return {
    buffer: Buffer.from(found.b64, "base64"),
    contentType: found.mime,
  };
}

export function getSubsiteMeta(slug: string): SubsiteMeta | null {
  const html = readSubsiteHtml(slug);
  if (!html) return null;

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const descMatch = html.match(
    /<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i
  );

  const rootMatch = html.match(/:root\s*\{([^}]*)\}/i);
  const rootCss = rootMatch ? rootMatch[1] : "";
  const pickVar = (names: string[], fallback: string) => {
    for (const name of names) {
      const m = rootCss.match(new RegExp(`${name}\\s*:\\s*([^;}]+)`, "i"));
      if (m) return m[1].trim();
    }
    return fallback;
  };

  const title = decodeHtmlEntities(
    (titleMatch?.[1] || slug).replace(/\s+/g, " ").trim()
  );
  const h1 = decodeHtmlEntities(
    (h1Match?.[1] || title)
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  );
  const description = decodeHtmlEntities(
    (descMatch?.[1] || "").replace(/\s+/g, " ").trim()
  );

  return {
    slug,
    href: `/${encodeURIComponent(slug)}`,
    title,
    h1,
    description,
    bg: pickVar(["--bg", "--paper", "--cream", "--color-paper"], "#111111"),
    fg: pickVar(["--text", "--ink", "--color-ink"], "#f4f4f0"),
    accent: pickVar(
      ["--accent", "--rose", "--color-lime", "--gold"],
      "#d8ff00"
    ),
    hasHeroImage: findHeroImageMatch(html) !== null,
  };
}
