"use client";
import { useState } from "react";
import AssetSlot from "./AssetSlot";

type Tab = "architecture" | "status" | "brief";

export default function BirdIdPlate({ hasBirdPhoto }: { hasBirdPhoto: boolean }) {
  const [tab, setTab] = useState<Tab>("architecture");

  return (
    <section id="bird-identification-web-app" className="chapter paper-surface bird-chapter">
      <div className="wrap reveal">
        <div className="chapter-bar">
          <span className="chapter-code">PLATE 02 OF 08 / WILDLIFE TECHNOLOGY</span>
          <span className="chapter-loc">CH. 03 · IN THE WILD · UNDER DEVELOPMENT</span>
        </div>

        <div className="plate-header paper">
          <div>
            <p className="plate-kicker dark">
              <span>Ornithology Tooling</span>
              <span>Python · Flask · OpenCV</span>
              <span className="stamp-inline rust">Under development</span>
            </p>
            <p className="plate-project-name dark">Bird Identification Web App</p>
            <h2 className="plate-question dark">What bird was that?</h2>
          </div>

          <div className="mode-tabs paper" role="tablist" aria-label="Bird Identification view mode">
            {(
              [
                ["architecture", "Workflow"],
                ["status", "Status & Limits"],
                ["brief", "Asset Brief"],
              ] as [Tab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={tab === id ? "active" : ""}
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="bird-spread-grid">
          <div className="bird-specimen-stage">
            <figure className="bird-plate-frame large">
              {hasBirdPhoto ? (
                <img
                  src="/assets/bird.jpg"
                  alt="Bird identification reference visual"
                  className="bird-real-photo"
                />
              ) : (
                <AssetSlot
                  file="bird.jpg"
                  ratio="4/3"
                  label="Ornithology Specimen · Plate 02"
                  brief="Genuine field bird photograph or verified Flask web UI capture (no fabricated rankings)."
                  tone="paper"
                />
              )}
              <figcaption>
                <span>FIG. 2A · {hasBirdPhoto ? "Asian Bee Eater" : "Specimen plate slot"}</span>
              </figcaption>
            </figure>
          </div>

          <div className="bird-spread-body">
            {tab === "architecture" && (
              <>
                <p className="body-lead">
                  An early web application built to explore practical bird identification workflows &mdash; separating frontend and backend responsibilities cleanly while investigating session-based state and YOLOv8 tooling.
                </p>

                <ol className="bird-flow" aria-label="Documented development architecture">
                  <li>
                    <span className="bf-num">01</span>
                    <div>
                      <strong>Separate Frontend Layer</strong>
                      <p>Dedicated interface decoupled from inference and backend processing.</p>
                    </div>
                  </li>
                  <li>
                    <span className="bf-num">02</span>
                    <div>
                      <strong>Flask Backend &amp; Session State</strong>
                      <p>Manages per-session workflow state cleanly across requests.</p>
                    </div>
                  </li>
                  <li>
                    <span className="bf-num">03</span>
                    <div>
                      <strong>OpenCV &amp; YOLOv8 Exploration</strong>
                      <p>Image preprocessing and exploratory object-detection evaluation.</p>
                    </div>
                  </li>
                </ol>

                <div className="arch-ledger paper compact">
                  <div>
                    <span className="ledger-k">Built with</span>
                    <ul className="tool-pills paper">
                      {["Python", "Flask", "OpenCV", "YOLOv8 (exploring)"].map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}

            {tab === "status" && (
              <div className="bird-tab-panel">
                <p className="body-lead">
                  Keeping the field record honest matters more than overselling an unfinished model.
                </p>
                <dl className="bird-dossier-list">
                  <div>
                    <dt>Development stage</dt>
                    <dd>Actively under development &mdash; architectural scaffold and exploratory CV pipeline.</dd>
                  </div>
                  <div>
                    <dt>Unverified features</dt>
                    <dd>Species image recognition accuracy and candidate ranking are <strong>not yet verified</strong> features.</dd>
                  </div>
                  <div>
                    <dt>Caution</dt>
                    <dd className="caution-line dark">Do not treat prototype outputs or sample labels as validated ornithological identification.</dd>
                  </div>
                </dl>
              </div>
            )}

            {tab === "brief" && (
              <div className="bird-tab-panel">
                <p className="body-lead">
                  What belongs in this plate once verified material is ready.
                </p>
                <dl className="bird-dossier-list">
                  <div>
                    <dt>Target asset path</dt>
                    <dd><code>public/assets/bird.jpg</code> &mdash; horizontal 4:3 crop.</dd>
                  </div>
                  <div>
                    <dt>Sourcing brief</dt>
                    <dd>Supply a genuine field bird photograph or a verified capture of the running Flask web UI (no fabricated species probabilities or mock ranking cards).</dd>
                  </div>
                  <div>
                    <dt>Automatic swap</dt>
                    <dd>Dropping the file in automatically replaces the graphite specimen sketch while keeping the layout intact.</dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="bird-spread-foot">
              <span className="mono-label">Ornithology Field Sheet · No. 02</span>
              <span className="mono-label muted">Part of Ch. 03 · In the Wild</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
