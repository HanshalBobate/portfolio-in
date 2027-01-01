"use client";
import { useState } from "react";

type Leaf = { id: string; name: string; plate: string; domain: string; note: string };
type Node = { q: string; hint: string; a: [string, Node | Leaf][] };

const tree: Node = {
  q: "Does it use a camera to see?",
  hint: "Choose a branch to trace a project through the archive.",
  a: [
    [
      "Yes — visual perception",
      {
        q: "What is the lens pointed at?",
        hint: "Branch 01 · Computer vision & field sensing",
        a: [
          [
            "Tigers & stripe identity",
            {
              id: "wildid",
              name: "WildID",
              plate: "Plate 01",
              domain: "Wildlife Tech",
              note: "Segmentation, stripe-pattern matching, synthetic data & conservation RAG.",
            },
          ],
          [
            "Birds in the canopy",
            {
              id: "bird-identification-web-app",
              name: "Bird Identification Web App",
              plate: "Plate 02",
              domain: "Wildlife Tech",
              note: "Early Flask & OpenCV web app exploring YOLOv8 recognition.",
            },
          ],
          [
            "Terrain ahead of a rover",
            {
              id: "vision-based-autonomous-navigation",
              name: "Vision-Based Autonomous Navigation",
              plate: "Plate 03",
              domain: "Robotics",
              note: "Depth estimation, YOLO fusion & Follow-the-Gap outdoor planning.",
            },
          ],
        ],
      },
    ],
    [
      "No — text, agents, or rooms",
      {
        q: "What signal does it listen to?",
        hint: "Branch 02 · Interfaces, local AI & embedded systems",
        a: [
          [
            "Live chat DOM in a terminal",
            {
              id: "whtui",
              name: "WhTUI",
              plate: "Plate 04",
              domain: "Developer Tools",
              note: "Keyboard-first WhatsApp terminal client via Playwright & Node.js.",
            },
          ],
          [
            "Multilingual health questions",
            {
              id: "g1saathi",
              name: "G1Saathi",
              plate: "Plate 05",
              domain: "Local Agentic AI",
              note: "Source-grounded RAG assistant across English, Hindi, Marathi & Hinglish.",
            },
          ],
          [
            "Presence inside a room",
            {
              id: "smart-energy-optimisation",
              name: "Smart Energy Optimisation",
              plate: "Plate 06",
              domain: "Embedded Systems",
              note: "ESP32 occupancy sensing for automatic fan and light control.",
            },
          ],
        ],
      },
    ],
  ],
};

const indexEntries: {
  id: string;
  plate: string;
  name: string;
  chapter: string;
  question: string;
  status?: string;
}[] = [
  { id: "wildid", plate: "01", name: "WildID", chapter: "In the Wild", question: "Which tiger is this?", status: "Prototype" },
  { id: "bird-identification-web-app", plate: "02", name: "Bird Identification Web App", chapter: "In the Wild", question: "What bird was that?", status: "In dev" },
  { id: "vision-based-autonomous-navigation", plate: "03", name: "Autonomous Navigation", chapter: "Systems", question: "Where is it safe to drive?" },
  { id: "whtui", plate: "04", name: "WhTUI", chapter: "Systems", question: "What just changed on the page?" },
  { id: "g1saathi", plate: "05", name: "G1Saathi", chapter: "Systems", question: "Where did that answer come from?" },
  { id: "smart-energy-optimisation", plate: "06", name: "Smart Energy Optimisation", chapter: "Systems", question: "Is anyone here?", status: "Patent pending" },
];

export default function Key() {
  const [at, setAt] = useState<Node | Leaf>(tree);
  const [trail, setTrail] = useState<string[]>([]);

  const choose = (label: string, next: Node | Leaf) => {
    setTrail((t) => [...t, label]);
    setAt(next);
  };
  const reset = () => {
    setTrail([]);
    setAt(tree);
  };

  const matchedId = "id" in at ? at.id : null;
  const candidateIds =
    "q" in at
      ? at === tree
        ? indexEntries.map((e) => e.id)
        : trail[0]?.startsWith("Yes")
          ? ["wildid", "bird-identification-web-app", "vision-based-autonomous-navigation"]
          : ["whtui", "g1saathi", "smart-energy-optimisation"]
      : [at.id];

  return (
    <div className="workbench-grid">
      <div className="dichotomy" aria-live="polite">
        <div className="dichotomy-head">
          <span className="mono-label">Taxonomic Key · Step {trail.length + 1}</span>
          {trail.length > 0 && (
            <button type="button" className="key-reset" onClick={reset}>
              Start over ↺
            </button>
          )}
        </div>

        {trail.length > 0 && (
          <div className="key-trail">
            {trail.map((step, i) => (
              <span key={step}>
                {i > 0 && <em aria-hidden="true">→</em>}
                {step}
              </span>
            ))}
          </div>
        )}

        {"q" in at ? (
          <>
            <h3 className="key-question">{at.q}</h3>
            <p className="key-hint">{at.hint}</p>
            <div className="key-options">
              {at.a.map(([label, next], idx) => (
                <button
                  type="button"
                  key={label}
                  className="key-choice"
                  onClick={() => choose(label, next)}
                >
                  <span className="key-num">0{idx + 1}</span>
                  <span className="key-label">{label}</span>
                  <span className="key-arrow" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="key-result">
            <span className="specimen-stamp">{at.plate} · {at.domain}</span>
            <h3 className="key-question">You&rsquo;ve identified <em>{at.name}</em>.</h3>
            <p className="key-hint">{at.note}</p>
            <div className="key-result-actions">
              <a className="journal-btn primary" href={`#${at.id}`}>
                Open Field Account ↓
              </a>
              <button type="button" className="journal-btn ghost" onClick={reset}>
                Classify Another
              </button>
            </div>
          </div>
        )}
      </div>

      <aside className="plate-index" aria-label="All project plates">
        <div className="plate-index-head">
          <span className="mono-label">Project Index · Plates 01–06</span>
          <span className="mono-label muted">Music 07 · CP 08</span>
        </div>
        <ol className="plate-index-list">
          {indexEntries.map((entry) => {
            const active = candidateIds.includes(entry.id);
            const focused = matchedId === entry.id;
            return (
              <li key={entry.id} className={`${active ? "in-scope" : "dimmed"} ${focused ? "focused" : ""}`}>
                <a href={`#${entry.id}`}>
                  <span className="pi-num">{entry.plate}</span>
                  <span className="pi-body">
                    <strong>{entry.name}</strong>
                    <small>{entry.question}</small>
                  </span>
                  <span className="pi-meta">
                    {entry.status ? <em className="pi-tag">{entry.status}</em> : <span>{entry.chapter}</span>}
                    <span className="pi-arrow" aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </aside>
    </div>
  );
}
