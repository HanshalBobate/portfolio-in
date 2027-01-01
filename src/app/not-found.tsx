import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 · Page Not Found",
  description: "This folio page does not exist in Hanshal Bobate's field journal.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="nf-shell">
      <div className="nf-card">
        <div className="nf-meta">
          <span>FIELD JOURNAL / ERR 404</span>
          <span>21.1458° N · 79.0882° E</span>
        </div>

        <svg className="nf-emblem" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
          <circle cx="32" cy="32" r="27" fill="none" stroke="#e4c279" strokeWidth="1.5" opacity="0.85" />
          <path
            d="M32 47 C32 34 22 27 17 23 C23 22 29 25 32 33 C35 25 41 22 47 23 C42 27 32 34 32 47 Z"
            fill="#e4c279"
            opacity="0.9"
          />
          <circle cx="32" cy="18" r="2.6" fill="#f3e6c8" />
        </svg>

        <p className="nf-kicker">UNCATALOGUED ENTRY</p>
        <h1 className="nf-title">
          This trail ends <em>off the map.</em>
        </h1>
        <p className="nf-copy">
          The page you looked for isn&rsquo;t in this volume. It may have been moved, renamed, or never archived.
        </p>

        <div className="nf-actions">
          <Link href="/" className="nf-btn primary">
            Return to Cover →
          </Link>
          <Link href="/#key" className="nf-btn">
            Browse Projects
          </Link>
          <Link href="/#contact" className="nf-btn">
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
