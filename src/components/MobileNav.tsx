"use client";
import { useState, useEffect } from "react";

const links = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Projects", "#key"],
  ["Music", "#music"],
  ["Codolio", "#cp"],
  ["Photography", "#photography"],
  ["Record", "#record"],
  ["Resume", "#resume"],
  ["Links", "#links"],
  ["Contact", "#contact"],
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 850) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="mobile-nav-shell">
      <div className="mobile-nav-bar">
        <a href="#top" className="mobile-nav-brand" onClick={() => setOpen(false)}>
          HANSHAL BOBATE
        </a>
        <button
          type="button"
          className="mobile-nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`hamburger ${open ? "is-open" : ""}`} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav-drawer" className="mobile-nav-drawer" aria-label="Mobile navigation">
          <ul>
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>
                  <span>{label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
