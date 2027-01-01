"use client";
import { useState } from "react";
import AssetSlot from "./AssetSlot";

type Mode = "specimen" | "pipeline" | "dossier";

const stages = [
  { n: "01", title: "Tiger Segmentation", desc: "Isolates the individual tiger body from dense forest clutter and background foliage." },
  { n: "02", title: "Stripe-Pattern Extraction", desc: "Extracts distinctive flank and facial stripe geometry invariant to lighting changes." },
  { n: "03", title: "Pose Estimation", desc: "Accounts for walking angle and body orientation before comparing candidates." },
  { n: "04", title: "Identity Matching", desc: "Compares extracted stripe representations against known individuals." },
  { n: "05", title: "Synthetic Dataset Generation", desc: "Built with the Blender Python API to augment scarce real-world camera-trap poses." },
  { n: "06", title: "Conservation Dashboard", desc: "Organizes sightings and prototype records for field researchers to review." },
  { n: "07", title: "Persistent-Memory RAG Chatbot", desc: "Answers queries over stored conservation context across sessions." },
];

export default function WildIdPlate({ hasRealOutput }: { hasRealOutput: boolean }) {
  const [mode, setMode] = useState<Mode>("specimen");

  return (
    <section id="wildid" className="chapter forest-surface wild-chapter">
      <div className="wrap reveal">
        <div className="chapter-bar dark">
          <span className="chapter-code light">PLATE 01 OF 08 / WILDLIFE TECHNOLOGY</span>
          <span className="chapter-loc light">CH. 03 · IN THE WILD · COMPUTER VISION</span>
        </div>

        <div className="plate-header dark">
          <div>
            <p className="plate-kicker">
              <span>Conservation AI</span>
              <span>Python · Blender · OpenCV · RAG</span>
              <span className="stamp-inline amber">Prototype</span>
            </p>
            <p className="plate-project-name">WildID</p>
            <h2 className="plate-question">Which tiger is this?</h2>
          </div>
        <div className="mode-tabs" role="tablist" aria-label="WildID view mode">
          {(
            [
              ["specimen", "Specimen Plate"],
              ["pipeline", "Pipeline"],
              ["dossier", "Field Dossier"],
            ] as [Mode, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              className={mode === id ? "active" : ""}
              onClick={() => setMode(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="wild-layout">
        <div className="wild-visual">
          <div className="specimen-mount">
            <figure className="specimen-photo">
              {hasRealOutput ? (
                <img
                  src="/assets/field.jpg"
                  alt="WildID tiger stripe pattern segmentation and matching output"
                  className={mode === "pipeline" ? "dimmed-study" : ""}
                />
              ) : (
                <AssetSlot
                  file="field.jpg"
                  ratio="4/5"
                  label="Specimen Plate · WildID"
                  brief="Real WildID output, camera-trap frame, or Blender synthetic render. No invented scores."
                  tone="forest"
                  className={mode === "pipeline" ? "dimmed-slot" : ""}
                />
              )}
              {mode === "pipeline" && hasRealOutput && (
                <div className="specimen-overlay" aria-label="Conceptual pipeline layers">
                  <svg viewBox="0 0 600 750" className="reticle-svg" aria-hidden="true">
                    <rect x="34" y="34" width="532" height="682" fill="none" stroke="rgba(239,230,210,0.4)" strokeWidth="1" strokeDasharray="6 6" />
                    <path d="M34 90 V34 H90 M510 34 H566 V90 M566 660 V716 H510 M90 716 H34 V660" fill="none" stroke="#C98229" strokeWidth="2.5" />
                    <line x1="34" y1="375" x2="566" y2="375" stroke="rgba(239,230,210,0.22)" strokeWidth="1" />
                    <line x1="300" y1="34" x2="300" y2="716" stroke="rgba(239,230,210,0.22)" strokeWidth="1" />
                    <circle cx="300" cy="310" r="95" fill="none" stroke="rgba(201,130,41,0.75)" strokeWidth="1.2" strokeDasharray="4 5" />
                  </svg>
                  <div className="overlay-legend">
                    <span className="mono-label amber">Schematic Overlay Only</span>
                    <p>Conceptual stage guide &mdash; no live detection box or accuracy score is plotted here.</p>
                  </div>
                </div>
              )}
              <figcaption>
                <span>Panthera tigris tigris</span>
                <span>
                  {hasRealOutput
                    ? "Supplied WildID visual · public/assets/field.jpg"
                    : "Awaiting public/assets/field.jpg"}
                </span>
              </figcaption>
            </figure>

            <div className="wild-note-slip">
              <img src="/assets/ref/note-paper-wide.png" alt="" aria-hidden="true" />
              <div className="wild-note-text">
                <span className="hand-head">Record · WILDHACK 2K26</span>
                <p>Special Mention &amp; ₹5,000 prize.</p>
                <small>Ballarpur Institute of Technology with Tadoba-Andhari Tiger Reserve &amp; Synora Labs.</small>
              </div>
            </div>
          </div>
        </div>

        <div className="wild-body">
          {mode === "specimen" && (
            <>
              <p className="spread-lead">
                Every Bengal tiger carries an individual coat pattern. WildID is a conservation-technology prototype built to move from raw camera-trap imagery to structured stripe identification, pose-aware matching, and persistent research notes.
              </p>
              <div className="arch-ledger dark">
                <div>
                  <span className="ledger-k">What it does</span>
                  <p>Identifies individual tigers from their visual patterns across cluttered forest environments.</p>
                </div>
                <div>
                  <span className="ledger-k">How it works</span>
                  <p>Tiger segmentation, stripe-pattern extraction, pose estimation, identity matching, synthetic dataset generation, conservation dashboard, and a persistent-memory RAG chatbot.</p>
                </div>
                <div>
                  <span className="ledger-k">Built with</span>
                  <ul className="tool-pills dark">
                    {["Python", "Blender Python API", "OpenCV", "RAG"].map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="ledger-k">Caution</span>
                  <p className="caution-line">A prototype. No accuracy figures are published here.</p>
                </div>
              </div>
            </>
          )}

          {mode === "pipeline" && (
            <div className="pipeline-view">
              <p className="spread-lead compact">
                Seven connected components documented in the WildID prototype architecture.
              </p>
              <ol className="stage-list dark">
                {stages.map((s) => (
                  <li key={s.n}>
                    <span className="stage-num">{s.n}</span>
                    <div>
                      <strong>{s.title}</strong>
                      <p>{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {mode === "dossier" && (
            <div className="dossier-view">
              <p className="spread-lead compact">
                Documentation status &amp; evidence still awaiting publication from the prototype repository.
              </p>
              <dl className="dossier-list">
                <div>
                  <dt>Status</dt>
                  <dd>Working prototype · Special Mention &amp; ₹5,000 prize, WILDHACK 2K26.</dd>
                </div>
                <div>
                  <dt>Synthetic data</dt>
                  <dd>Generated with the Blender Python API to test varying tiger viewpoints without fabricating field sightings.</dd>
                </div>
                <div>
                  <dt>Visual asset brief</dt>
                  <dd>Replace reference plate with verified segmentation / stripe extraction output at <code>public/assets/field.jpg</code> (4:3). Do not publish invented confidence scores.</dd>
                </div>
                <div>
                  <dt>Disclaimer</dt>
                  <dd>No precision, recall, or recognition accuracy figures are claimed on this page.</dd>
                </div>
              </dl>
            </div>
          )}

          <div className="wild-strip-footer">
            <span className="wild-footer-mark" aria-hidden="true">✦</span>
            <span>Tadoba-Andhari Tiger Reserve context · Field Archive Vol. 01</span>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
