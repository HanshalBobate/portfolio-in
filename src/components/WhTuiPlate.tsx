"use client";
import { useState } from "react";

type Tab = "flow" | "capture";

const processes = [
  { id: "01", label: "Chromium Context", desc: "Persistent Playwright browser context maintaining an authenticated WhatsApp Web session." },
  { id: "02", label: "DOM Observer", desc: "Watches live page mutations to reflect incoming messages and thread state changes in real time." },
  { id: "03", label: "Terminal UI", desc: "Renders chats, active threads, and navigation strictly for keyboard-first operation." },
  { id: "04", label: "Search & Commands", desc: "Fast keyboard commands and search without leaving the terminal window." },
  { id: "05", label: "Session Persistence", desc: "Retains login and session continuity between launches." },
];

export default function WhTuiPlate({ hasWhTuiShot }: { hasWhTuiShot: boolean }) {
  const [tab, setTab] = useState<Tab>("flow");

  return (
    <section id="whtui" className="chapter terminal-surface whtui-chapter">
      <div className="wrap reveal">
        <div className="chapter-bar term">
          <span className="chapter-code term">PLATE 04 OF 08 / DEVELOPER TOOLS &amp; AUTOMATION</span>
          <span className="chapter-loc term">CH. 04 · SYSTEMS · NODE.JS &amp; PLAYWRIGHT</span>
        </div>

        <div className="plate-header term">
          <div>
            <p className="plate-kicker term">
              <span>Keyboard Client</span>
              <span>Automation · Terminal UI</span>
              <span className="stamp-inline term-stamp">Open Source</span>
            </p>
            <p className="plate-project-name term">WhTUI</p>
            <h2 className="plate-question">What just changed on the page?</h2>
          </div>

          <div className="mode-tabs term" role="tablist" aria-label="WhTUI view mode">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "flow"}
              className={tab === "flow" ? "active" : ""}
              onClick={() => setTab("flow")}
            >
              Architecture Flow
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "capture"}
              className={tab === "capture" ? "active" : ""}
              onClick={() => setTab("capture")}
            >
              {hasWhTuiShot ? "Verified Capture" : "Capture Spec"}
            </button>
          </div>
        </div>

        <div className="whtui-spread-grid">
          <div className="whtui-copy">
            <p className="whtui-lead">
              Use WhatsApp from a terminal, entirely by keyboard. WhTUI wraps a persistent Chromium context with Playwright, listens directly to live DOM mutations, and exposes search, commands, and session continuity inside a lean terminal interface.
            </p>

            <ul className="whtui-specs">
              <li><span>Runtime</span> Node.js &amp; Playwright</li>
              <li><span>Browser</span> Persistent Chromium context</li>
              <li><span>Sync</span> Live DOM mutation observation</li>
              <li><span>Control</span> Keyboard navigation, search &amp; commands</li>
              <li><span>State</span> Session persistence across runs</li>
            </ul>

            <div className="whtui-actions">
              <a
                className="journal-btn terminal-btn"
                href="https://github.com/HanshalBobate/WhTUI"
                target="_blank"
                rel="noreferrer"
              >
                WhTUI on GitHub ↗
              </a>
              <span className="whtui-caveat">
                Reads WhatsApp Web&rsquo;s page structure, so upstream changes there can affect it.
              </span>
            </div>
          </div>

          <div className="whtui-frame-col">
            <div className="terminal-spec-sheet">
              <div className="term-bar">
                <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="term-title">
                  {tab === "flow" ? "whtui · process architecture" : "whtui · screenshot specification"}
                </span>
                <span className="term-status">
                  {hasWhTuiShot ? "VERIFIED CAPTURE" : "SCREENSHOT PENDING"}
                </span>
              </div>

              {tab === "flow" ? (
                <div className="term-body-honest">
                  <p className="term-comment"># Documented architecture</p>
                  <div className="term-arch-rows">
                    {processes.map((proc) => (
                      <div key={proc.id} className="term-proc-row">
                        <span className="t-key">PROC {proc.id}</span>
                        <div>
                          <span className="t-val">{proc.label}</span>
                          <p className="t-desc">{proc.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : hasWhTuiShot ? (
                <img
                  src="/assets/terminal.png"
                  alt="WhTUI terminal interface screenshot"
                  className="term-real-img"
                />
              ) : (
                <div className="term-body-honest">
                  <p className="term-comment"># Awaiting genuine redacted terminal capture.</p>
                  <div className="term-upload-brief">
                    <span className="mono-label term-accent">Asset Slot · public/assets/terminal.png (16:10)</span>
                    <p>
                      Drop a verified WhTUI screenshot here after removing all phone numbers, contact names, group titles, and private message text. The frame will switch to displaying the real capture automatically.
                    </p>
                  </div>
                  <div className="term-checklist">
                    <span>[ ] Contacts &amp; numbers redacted</span>
                    <span>[ ] Private message content removed</span>
                    <span>[ ] Native 16:10 terminal capture</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
