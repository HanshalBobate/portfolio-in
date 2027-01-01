"use client";
import { useState } from "react";
import AssetSlot from "./AssetSlot";

const pipeline = [
  {
    n: "01",
    short: "Depth",
    title: "Depth Estimation",
    detail: "Estimates relative distance across the outdoor frame ahead of the chassis so free ground separates from nearby hazards.",
    sector: "full",
  },
  {
    n: "02",
    short: "Detect",
    title: "Object Detection",
    detail: "YOLOv8 detects discrete obstacles in the camera view that depth cues alone might blur or under-represent.",
    sector: "obstacles",
  },
  {
    n: "03",
    short: "Segment",
    title: "Obstacle Segmentation",
    detail: "Refines occupied regions into navigable vs. blocked terrain boundaries ahead of the vehicle.",
    sector: "obstacles",
  },
  {
    n: "04",
    short: "Polar",
    title: "Depth-to-Polar Conversion",
    detail: "Projects image-space depth into an angular polar array centered on the rover heading.",
    sector: "polar",
  },
  {
    n: "05",
    short: "Fuse",
    title: "YOLO Fusion",
    detail: "Merges detected object footprints directly onto the polar clearance map before planning.",
    sector: "polar",
  },
  {
    n: "06",
    short: "Plan",
    title: "Follow-the-Gap Planning",
    detail: "Identifies the widest safe angular opening in the fused polar array to steer toward.",
    sector: "gap",
  },
  {
    n: "07",
    short: "Safety",
    title: "Safety Filtering",
    detail: "Applies safety constraints to the chosen heading before issuing any navigation command.",
    sector: "gap",
  },
];

export default function RoverPlate({ hasRealOutput }: { hasRealOutput: boolean }) {
  const [stepIdx, setStepIdx] = useState(5);
  const current = pipeline[stepIdx];

  return (
    <section id="vision-based-autonomous-navigation" className="chapter blueprint-surface rover-chapter">
      <div className="wrap reveal">
        <div className="chapter-bar dark">
          <span className="chapter-code ice">PLATE 03 OF 08 / ROBOTICS &amp; PERCEPTION</span>
          <span className="chapter-loc ice">CH. 04 · SYSTEMS · UGV NAVIGATION</span>
        </div>

        <div className="plate-header blueprint">
          <div>
            <p className="plate-kicker">
              <span>Unmanned Ground Vehicle</span>
              <span>Depth · YOLOv8 · Follow-the-Gap</span>
              <span className="stamp-inline ice">Featured</span>
            </p>
            <p className="plate-project-name">Vision-Based Autonomous Navigation</p>
            <h2 className="plate-question">Where is it safe to drive?</h2>
          </div>
        <div className="bp-sheet-meta">
          <span>DWG NO. UGV-03</span>
          <span>PERCEPTION → PLANNING</span>
        </div>
      </div>

      <div className="rover-blueprint-sheet">
        <div className="rover-main-drawing">
          {hasRealOutput ? (
            <img
              src="/assets/schematic.png"
              alt="Ground vehicle depth estimation and Follow-the-Gap perception output"
              className="rover-iso-img"
            />
          ) : (
            <AssetSlot
              file="schematic.png"
              ratio="4/3"
              label="FIG. 3A · Main Perception / Rover Plate"
              brief="Real depth-map / YOLO fusion frame, CAD render, or outdoor UGV chassis photograph."
              tone="blueprint"
            />
          )}
          <div className="bp-caption-strip">
            <span>FIG. 3A · {hasRealOutput ? "Supplied perception visual" : "Awaiting public/assets/schematic.png"}</span>
            <span>Unique orthographic drawings at right</span>
          </div>
        </div>

        <div className="rover-ortho-column" aria-label="Orthographic engineering views">
          <figure>
            <img src="/assets/ref/rover-ortho-front.png" alt="Front orthographic elevation of ground vehicle" />
            <figcaption>Front Elevation</figcaption>
          </figure>
          <figure>
            <img src="/assets/ref/rover-ortho-side.png" alt="Side orthographic elevation of ground vehicle" />
            <figcaption>Side Elevation</figcaption>
          </figure>
          <figure>
            <img src="/assets/ref/rover-ortho-top.png" alt="Top plan view of ground vehicle" />
            <figcaption>Top Plan</figcaption>
          </figure>
        </div>
      </div>

      <div className="rover-pipeline-band">
        <div className="rover-pipeline-left">
          <div className="rp-intro">
            <span className="mono-label ice">Interactive Architecture · 07 Stages</span>
            <p>
              Perception and outdoor navigation pipeline for an Unmanned Ground Vehicle. Select a stage to inspect its role in the schematic.
            </p>
          </div>
          <div className="rp-steps" role="tablist" aria-label="Navigation pipeline stages">
            {pipeline.map((p, idx) => (
              <button
                key={p.n}
                type="button"
                role="tab"
                aria-selected={idx === stepIdx}
                className={idx === stepIdx ? "active" : ""}
                onClick={() => setStepIdx(idx)}
              >
                <span>{p.n}</span>
                <strong>{p.short}</strong>
              </button>
            ))}
          </div>
          <div className="rp-active-detail" aria-live="polite">
            <span className="mono-label ice">Stage {current.n} / 07</span>
            <h4>{current.title}</h4>
            <p>{current.detail}</p>
          </div>
          <ul className="tool-pills ice">
            {["Python", "YOLOv8", "OpenCV", "Depth Estimation"].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="rover-polar-panel">
          <svg viewBox="0 0 380 250" className="polar-svg" role="img" aria-label="Conceptual polar Follow-the-Gap diagram">
            <defs>
              <radialGradient id="polarGlow" cx="50%" cy="92%" r="85%">
                <stop offset="0%" stopColor="rgba(201,130,41,0.22)" />
                <stop offset="100%" stopColor="rgba(13,34,54,0)" />
              </radialGradient>
            </defs>
            <rect x="0" y="0" width="380" height="250" fill="url(#polarGlow)" />
            {/* Concentric polar arcs */}
            {[55, 110, 165, 210].map((r) => (
              <path
                key={r}
                d={`M ${190 - r} 225 A ${r} ${r} 0 0 1 ${190 + r} 225`}
                fill="none"
                stroke={current.sector === "polar" ? "rgba(182,214,240,0.48)" : "rgba(182,214,240,0.2)"}
                strokeWidth={current.sector === "polar" ? 1.4 : 1}
                strokeDasharray={r === 210 ? "4 4" : undefined}
              />
            ))}
            {/* Radial bearing ticks */}
            {[-60, -30, 0, 30, 60].map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1="190"
                  y1="225"
                  x2={190 + Math.cos(rad) * 210}
                  y2={225 + Math.sin(rad) * 210}
                  stroke="rgba(182,214,240,0.16)"
                  strokeWidth="1"
                />
              );
            })}
            {/* Schematic open gap sector */}
            <path
              d="M 190 225 L 146 38 A 192 192 0 0 1 258 45 Z"
              fill={current.sector === "gap" ? "rgba(201,130,41,0.24)" : "rgba(201,130,41,0.08)"}
              stroke={current.sector === "gap" ? "rgba(222,163,76,0.9)" : "rgba(201,130,41,0.35)"}
              strokeWidth={current.sector === "gap" ? 1.6 : 1}
            />
            {/* Schematic obstacle blocks (abstract diagram, not field data) */}
            <path
              d="M 62 128 Q 95 102 128 118 L 138 148 Q 100 158 72 150 Z"
              fill={current.sector === "obstacles" ? "rgba(123,59,33,0.6)" : "rgba(182,214,240,0.12)"}
              stroke={current.sector === "obstacles" ? "#E29563" : "rgba(182,214,240,0.35)"}
              strokeWidth="1.2"
            />
            <path
              d="M 272 110 Q 305 104 330 132 L 315 162 Q 282 150 264 140 Z"
              fill={current.sector === "obstacles" ? "rgba(123,59,33,0.6)" : "rgba(182,214,240,0.12)"}
              stroke={current.sector === "obstacles" ? "#E29563" : "rgba(182,214,240,0.35)"}
              strokeWidth="1.2"
            />
            {/* Recommended gap vector arrow */}
            <line
              x1="190"
              y1="225"
              x2="205"
              y2="52"
              stroke={current.sector === "gap" ? "#E5A54B" : "rgba(229,165,75,0.45)"}
              strokeWidth={current.sector === "gap" ? 2.4 : 1.4}
              strokeDasharray="6 4"
            />
            <polygon points="206,44 199,57 211,58" fill="#E5A54B" />
            {/* Rover node */}
            <rect x="176" y="216" width="28" height="16" rx="3" fill="#0D2236" stroke="#E4EEF6" strokeWidth="1.6" />
            <circle cx="190" cy="224" r="3" fill="#E5A54B" />
            <text x="86" y="138" fill="#CFE1F0" fontSize="9" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">OBS</text>
            <text x="296" y="138" fill="#CFE1F0" fontSize="9" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">OBS</text>
            <text x="206" y="34" fill="#E5A54B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">OPEN GAP</text>
            <text x="190" y="246" fill="rgba(207,225,240,0.7)" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">UGV ORIGIN · 0° HEADING</text>
          </svg>
          <p className="polar-note">
            <strong>Conceptual polar schematic</strong> &mdash; illustrates Follow-the-Gap geometry.
            {hasRealOutput
              ? " Supplied depth output loaded separately."
              : " Field performance figures and real depth frames are not yet published here."}
          </p>
        </div>
      </div>
      </div>
    </section>
  );
}
