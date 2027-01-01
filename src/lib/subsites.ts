import fs from "node:fs";
import path from "node:path";

export const SUBSITES_DIR = path.join(process.cwd(), "subsites");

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
