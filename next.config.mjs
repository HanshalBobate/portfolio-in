import fs from "node:fs";
import path from "node:path";

const subsitesDir = path.join(process.cwd(), "subsites");

function getSubsiteRewrites() {
  if (!fs.existsSync(subsitesDir)) return [];
  return fs
    .readdirSync(subsitesDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        entry.name.toLowerCase().endsWith(".html") &&
        !entry.name.startsWith(".")
    )
    .map((entry) => {
      const slug = entry.name.slice(0, -5);
      return {
        source: `/${encodeURIComponent(slug)}`,
        destination: `/api/subsites/${encodeURIComponent(slug)}`,
      };
    });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      afterFiles: getSubsiteRewrites(),
    };
  },
};

export default nextConfig;
