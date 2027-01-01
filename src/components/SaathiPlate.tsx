"use client";
import { useState } from "react";

const langs = [
  { id: "en", label: "English", note: "Queries run locally through Ollama and are grounded against ChromaDB medical reference chunks before safety validation." },
  { id: "hi", label: "हिन्दी · Hindi", note: "Multilingual processing maps Hindi phrasing to the same local retrieval store so answers remain tied to retrieved sources." },
  { id: "mr", label: "मराठी · Marathi", note: "Designed to handle regional Marathi questions while preserving explicit source grounding and clinical caution." },
  { id: "hg", label: "Hinglish", note: "Code-switched queries are routed through the same multi-agent orchestration and validation checks before responding." },
];

export default function SaathiPlate({ hasArchitecture = false }: { hasArchitecture?: boolean }) {
  const [lang, setLang] = useState(langs[0]);

  return (
    <section id="g1saathi" className="chapter paper-surface saathi-chapter">
      <div className="wrap reveal">
        <div className="chapter-bar">
          <span className="chapter-code">PLATE 05 OF 08 / AGENTIC &amp; LOCAL AI</span>
          <span className="chapter-loc">CH. 04 · SYSTEMS · MULTILINGUAL RAG</span>
        </div>

        <div className="plate-header paper">
          <div>
            <p className="plate-kicker dark">
              <span>Local-First Healthcare Assistant</span>
              <span>Ollama · LangChain · ChromaDB</span>
            </p>
            <p className="plate-project-name dark">G1Saathi</p>
            <h2 className="plate-question dark">Where did that answer come from?</h2>
          </div>
        <div className="lang-switcher" role="tablist" aria-label="Supported query languages">
          {langs.map((l) => (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={lang.id === l.id}
              className={lang.id === l.id ? "active" : ""}
              onClick={() => setLang(l)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <div className="saathi-grid">
        <div className="saathi-flow" aria-label="G1Saathi local RAG pipeline">
          <div className="rag-track">
            <div className="rag-node">
              <span className="rag-step">01</span>
              <strong>Query</strong>
              <small>{lang.label}</small>
            </div>
            <span className="rag-connector" aria-hidden="true">→</span>
            <div className="rag-node">
              <span className="rag-step">02</span>
              <strong>Multi-Agent</strong>
              <small>LangChain orchestration</small>
            </div>
            <span className="rag-connector" aria-hidden="true">→</span>
            <div className="rag-node accent">
              <span className="rag-step">03</span>
              <strong>Retrieve</strong>
              <small>ChromaDB local vectors</small>
            </div>
            <span className="rag-connector" aria-hidden="true">→</span>
            <div className="rag-node">
              <span className="rag-step">04</span>
              <strong>Generate</strong>
              <small>Local LLM via Ollama</small>
            </div>
            <span className="rag-connector" aria-hidden="true">→</span>
            <div className="rag-node gate">
              <span className="rag-step">05</span>
              <strong>Safety Gate</strong>
              <small>Source-grounded check</small>
            </div>
          </div>
          <div className="rag-caption" aria-live="polite">
            <span className="mono-label">Language Lens · {lang.label}</span>
            <p>{lang.note}</p>
            {hasArchitecture ? (
              <img
                src="/assets/architecture.png"
                alt="G1Saathi RAG retrieval and multi-agent trace screenshot"
                className="saathi-real-img"
              />
            ) : (
              <small className="rag-api-line">Served via Flask &amp; FastAPI · Drop verified trace or architecture capture at <code>public/assets/architecture.png</code></small>
            )}
          </div>
        </div>

        <aside className="saathi-notes">
          <div className="arch-ledger paper">
            <div>
              <span className="ledger-k">What it does</span>
              <p>A local-first healthcare information assistant that answers from sources in English, Hindi, Marathi and Hinglish.</p>
            </div>
            <div>
              <span className="ledger-k">Built with</span>
              <ul className="tool-pills paper">
                {["Ollama", "LangChain", "ChromaDB", "Flask", "FastAPI"].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="ledger-k">Caution</span>
              <p className="caution-line dark">An information assistant, not a substitute for a clinician.</p>
            </div>
          </div>
        </aside>
      </div>
      </div>
    </section>
  );
}
