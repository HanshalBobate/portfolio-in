"use client";
import { useState } from "react";
import BiomeEdge from "./BiomeEdge";

export default function Room({ hasBoardPhoto = false }: { hasBoardPhoto?: boolean }) {
  const [on, setOn] = useState(false);

  return (
    <section id="smart-energy-optimisation" className={`chapter energy-surface ${on ? "lit" : ""}`}>
      <BiomeEdge
        seed={853}
        from="transparent"
        to="#ead9bc"
        variant="draft"
        height={60}
        side="top"
        ridge="rgba(23, 33, 25, 0.14)"
        className="energy-top-edge"
      />
      <div className="wrap reveal">
        <div className={`chapter-bar ${on ? "" : "dark"}`}>
          <span className={`chapter-code ${on ? "" : "ice"}`}>PLATE 06 OF 08 / EMBEDDED SYSTEMS</span>
          <span className={`chapter-loc ${on ? "" : "ice"}`}>CH. 04 · SYSTEMS · ESP32 &amp; OCCUPANCY CONTROL</span>
        </div>

        <div className="energy-header">
          <div>
            <p className="plate-kicker">
              <span>Hardware Automation</span>
              <span>ESP32 · Embedded C · Sensors</span>
              <span className={`stamp-inline ${on ? "dark-amber" : "amber"}`}>Patent pending</span>
            </p>
            <p className="plate-project-name">Smart Energy Optimisation</p>
            <h2 className="plate-question">Is anyone here?</h2>
          </div>

        <div className="energy-switch-wrap">
          <button
            type="button"
            role="switch"
            aria-checked={on}
            className="energy-switch"
            onClick={() => setOn((v) => !v)}
          >
            <span className="switch-track" aria-hidden="true">
              <span className="switch-thumb" />
            </span>
            <span>{on ? "Someone is in the room" : "Room is empty"}</span>
          </button>
          <small className="energy-note">Interactive demonstration of the rule &mdash; not live hardware.</small>
        </div>
      </div>

      <div className="energy-layout">
        <div className="energy-diagram" aria-live="polite">
          <svg viewBox="0 0 560 280" className="room-svg" role="img" aria-label={on ? "Room occupied: lights and fan active" : "Room empty: lights and fan idle"}>
            <defs>
              <radialGradient id="lampGlow" cx="50%" cy="22%" r="60%">
                <stop offset="0%" stopColor={on ? "rgba(244,205,114,0.62)" : "rgba(244,205,114,0)"} />
                <stop offset="100%" stopColor="rgba(244,205,114,0)" />
              </radialGradient>
            </defs>

            {/* Room cross-section */}
            <rect x="24" y="20" width="512" height="218" fill={on ? "rgba(232,198,118,0.12)" : "rgba(8,18,28,0.45)"} stroke={on ? "rgba(24,33,26,0.42)" : "rgba(182,214,240,0.28)"} strokeWidth="1.5" />
            <rect x="24" y="20" width="512" height="218" fill="url(#lampGlow)" />

            {/* Floor line */}
            <line x1="24" y1="214" x2="536" y2="214" stroke={on ? "rgba(24,33,26,0.35)" : "rgba(182,214,240,0.25)"} strokeWidth="1" />

            {/* Pendant lamp */}
            <line x1="175" y1="20" x2="175" y2="66" stroke={on ? "#3A2C12" : "#7E9AB2"} strokeWidth="1.5" />
            <path d="M 153 84 L 197 84 L 188 66 L 162 66 Z" fill={on ? "#C98229" : "#223748"} stroke={on ? "#2E2310" : "#8EA8BE"} strokeWidth="1.2" />
            <circle cx="175" cy="88" r={on ? 8 : 5} fill={on ? "#FFE498" : "#304758"} />

          {/* Ceiling fan */}
            <line x1="365" y1="20" x2="365" y2="66" stroke={on ? "#3A2C12" : "#7E9AB2"} strokeWidth="1.5" />
            <g transform="translate(365, 66)">
              <g className={on ? "fan-spin" : ""}>
                <line x1="-60" y1="0" x2="60" y2="0" stroke={on ? "#2A2416" : "#8EA8BE"} strokeWidth="5" strokeLinecap="round" />
                <line x1="-30" y1="0" x2="30" y2="0" stroke={on ? "rgba(201,130,41,0.6)" : "rgba(142,168,190,0.45)"} strokeWidth="2.5" strokeLinecap="round" />
              </g>
              <circle cx="0" cy="0" r="7" fill={on ? "#C98229" : "#223748"} stroke={on ? "#2A2416" : "#8EA8BE"} strokeWidth="1.4" />
            </g>

            {/* ESP32 + occupancy sensor wall mount */}
            <rect x="44" y="112" width="60" height="44" rx="2" fill={on ? "#1B2E22" : "#0A151E"} stroke={on ? "#C98229" : "#6D8AA3"} strokeWidth="1.4" />
            <text x="74" y="132" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#EFE6D2">ESP32</text>
            <text x="74" y="145" textAnchor="middle" fontSize="7" fontFamily="IBM Plex Mono, monospace" fill={on ? "#F3C372" : "#8AA5BA"}>{on ? "RELAY ON" : "IDLE"}</text>

            {/* Signal cone from sensor */}
            <path
              d="M 104 134 L 285 95 L 285 208 Z"
              fill={on ? "rgba(201,130,41,0.16)" : "rgba(182,214,240,0.04)"}
              stroke={on ? "rgba(201,130,41,0.55)" : "rgba(182,214,240,0.14)"}
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* Silhouette of occupant (only visible when occupied) */}
            <g opacity={on ? 1 : 0.08} style={{ transition: "opacity 0.45s ease" }}>
              <circle cx="268" cy="142" r="13" fill={on ? "#23291E" : "#8AA5BA"} />
              <path d="M 248 214 L 252 164 Q 268 154 284 164 L 288 214 Z" fill={on ? "#23291E" : "#8AA5BA"} />
            </g>

            {/* Control wiring traces */}
            <path
              d="M 74 112 V 40 H 175"
              fill="none"
              stroke={on ? "#C98229" : "rgba(182,214,240,0.25)"}
              strokeWidth={on ? 2 : 1.1}
              strokeDasharray={on ? undefined : "4 4"}
            />
            <path
              d="M 175 40 H 365"
              fill="none"
              stroke={on ? "#C98229" : "rgba(182,214,240,0.25)"}
              strokeWidth={on ? 2 : 1.1}
              strokeDasharray={on ? undefined : "4 4"}
            />

            {/* Status strip */}
            <text x="24" y="258" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill={on ? "#2C281D" : "rgba(220,232,242,0.78)"}>
              {on ? "STATE: OCCUPIED · LIGHTS ON · FAN ON" : "STATE: EMPTY · LIGHTS OFF · FAN OFF"}
            </text>
            <text x="536" y="258" textAnchor="end" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill={on ? "#5A4929" : "rgba(182,214,240,0.58)"}>
              RULE DIAGRAM
            </text>
          </svg>
        </div>

        <div className="energy-details">
          <div className={`arch-ledger ${on ? "paper" : "dark"}`}>
            <div>
              <span className="ledger-k">What it does</span>
              <p>Switches fans and lights according to whether anyone is in the room, to cut wasted electricity.</p>
            </div>
            <div>
              <span className="ledger-k">How it works</span>
              <p>ESP32 occupancy detection paired with automatic appliance control relays.</p>
            </div>
            <div>
              <span className="ledger-k">Built with</span>
              <ul className={`tool-pills ${on ? "paper" : "dark"}`}>
                {["ESP32", "Embedded C", "Sensors"].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="ledger-k">Caution</span>
              <p className={`caution-line ${on ? "dark" : ""}`}>Patent application in progress. No patent has been granted.</p>
            </div>
            <div>
              <span className="ledger-k">Hardware photo</span>
              {hasBoardPhoto ? (
                <img
                  src="/assets/board.jpg"
                  alt="ESP32 smart energy monitor breadboard and relay hardware"
                  className="board-real-img"
                />
              ) : (
                <p className="brief-note">Add photo of the real ESP32 board and relay setup at <code>public/assets/board.jpg</code> (4:3).</p>
              )}
            </div>
          </div>
        </div>
      </div>
      </div>
      <BiomeEdge
        seed={907}
        from="transparent"
        to="#e2d1b1"
        variant="topo"
        height={56}
        side="bottom"
        ridge="rgba(23, 33, 25, 0.14)"
        className="energy-bottom-edge"
      />
    </section>
  );
}
