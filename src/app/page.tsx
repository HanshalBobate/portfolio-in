import fs from "node:fs";
import path from "node:path";
import Cover from "@/components/Cover";
import Key from "@/components/Key";
import WildIdPlate from "@/components/WildIdPlate";
import BirdIdPlate from "@/components/BirdIdPlate";
import RoverPlate from "@/components/RoverPlate";
import WhTuiPlate from "@/components/WhTuiPlate";
import SaathiPlate from "@/components/SaathiPlate";
import Room from "@/components/Room";
import MusicPlate from "@/components/MusicPlate";
import CodolioPlate from "@/components/CodolioPlate";
import BiomeEdge from "@/components/BiomeEdge";
import AssetSlot from "@/components/AssetSlot";
import JournalMotion from "@/components/JournalMotion";
import MobileNav from "@/components/MobileNav";
import FooterScene from "@/components/FooterScene";
import { skills, recognition } from "@/data/content";
import { assets } from "@/lib/assets";
import { fetchCodolioProfile, CODOLIO_URL } from "@/lib/codolio";
import { fetchYouTubePlaylist } from "@/lib/playlist";

function hasPublicAsset(file: string) {
  return fs.existsSync(path.join(process.cwd(), "public/assets", file));
}

export const revalidate = 900;

export default async function Page() {
  const [codolioData, playlistData] = await Promise.all([
    fetchCodolioProfile(),
    fetchYouTubePlaylist(),
  ]);
  const hasPortrait = hasPublicAsset(assets.portrait.file);
  const hasObserverCollage = hasPublicAsset(assets.observerCollage.file);
  const hasWildIdOutput = hasPublicAsset(assets.wildid.file);
  const hasUgvOutput = hasPublicAsset(assets.ugv.file);
  const hasWhTuiShot = hasPublicAsset(assets.whtui.file);
  const hasArchitecture = hasPublicAsset(assets.g1saathi.file);
  const hasBoardPhoto = hasPublicAsset(assets.energy.file);
  const hasBirdPhoto = hasPublicAsset(assets.birdid.file);
  const hasPhoto1 = hasPublicAsset(assets.photo1.file);
  const hasPhoto2 = hasPublicAsset(assets.photo2.file);
  const hasPhoto3 = hasPublicAsset(assets.photo3.file);
  const hasFooterBird = hasPublicAsset("footer-bird.png") || hasPublicAsset("footer.jpg");
  const fieldSlots = [
    { id: "field-01", meta: assets.field, ratioClass: "r-32", frame: "FRAME 01A · 3:2" },
    { id: "field-02", meta: assets.field2, ratioClass: "r-45", frame: "FRAME 02A · 4:5" },
    { id: "field-03", meta: assets.field3, ratioClass: "r-11", frame: "FRAME 03A · 1:1" },
  ].map((slot) => ({ ...slot, ready: hasPublicAsset(slot.meta.file) }));

  return (
    <>
      <JournalMotion />
      <MobileNav />
      <main id="top">
        {/* SACRED HERO — UNTOUCHED */}
        <Cover />

        {/* CHAPTER 01 — THE OBSERVER (seamless continuation of hero aged contour paper) */}
        <section id="about" className="chapter paper-surface observer-chapter">
          <div className="wrap">
            <div className="chapter-bar">
              <span className="chapter-code">CH. 01 / THE OBSERVER</span>
              <span className="chapter-loc">21.1458° N · 79.0882° E · NAGPUR, INDIA</span>
            </div>

            <div className="observer-grid reveal">
              <div className="observer-copy">
                <h2 className="chapter-title">
                  Looking closely, in the field and in the code.
                </h2>
                <blockquote className="observer-quote">
                  &ldquo;Birds, forests and the night sky reward the same habit as debugging: look again before deciding what you saw.&rdquo;
                </blockquote>
                <p className="body-lead">
                  I&rsquo;m <strong>Hanshal Vivek Bobate</strong>, a Computer Science &amp; Engineering (AI/ML) student at Ramdeobaba University, Nagpur (expected 2028). I work across backend engineering, computer vision, local AI systems, robotics, and embedded hardware &mdash; grounded in curiosity about the natural world.
                </p>
                <p className="body-copy">
                  Away from terminals and breadboards: wildlife photography, bird watching, astronomy, travel, DIY electronics, and ghazals. Most of my projects start where a real-world question meets an instrument, a lens, or a stubborn workflow.
                </p>

                <dl className="observer-facts">
                  <div>
                    <dt>Study</dt>
                    <dd>B.Tech CSE (AI &amp; ML), Ramdeobaba University · 2028</dd>
                  </div>
                  <div>
                    <dt>Focus</dt>
                    <dd>Computer Vision · Backend Systems · Robotics · Wildlife Tech</dd>
                  </div>
                  <div>
                    <dt>Base</dt>
                    <dd>Nagpur, Maharashtra (near Tadoba-Andhari &amp; Pench)</dd>
                  </div>
                </dl>
              </div>

              <div className="observer-visual">
                <div className="observer-collage">
                  {hasObserverCollage && (
                    <img
                      src={`/assets/${assets.observerCollage.file}`}
                      alt=""
                      aria-hidden="true"
                      className="collage-backdrop"
                    />
                  )}
                  <div className="observer-backplate" aria-hidden="true" />
                  <figure className="observer-photo-card">
                    <span className="corner-mount cm-tl" aria-hidden="true" />
                    <span className="corner-mount cm-tr" aria-hidden="true" />
                    {hasPortrait ? (
                      <img
                        src={`/assets/${assets.portrait.file}`}
                        alt={assets.portrait.alt}
                        className="observer-photo"
                      />
                    ) : (
                      <AssetSlot
                        file={assets.portrait.file}
                        ratio="4/5"
                        label="Portrait · The Observer"
                        brief={assets.portrait.note}
                        tone="paper"
                      />
                    )}
                    <figcaption>
                      <span>{hasPortrait ? "Portrait · Hanshal Bobate" : "Portrait slot"}</span>
                    </figcaption>
                  </figure>

                  <div className="observer-index-card">
                    <span className="mono-label">Field Notes · Vol. 01</span>
                    <ul>
                      <li><span>01</span> Wildlife identification &amp; conservation AI</li>
                      <li><span>02</span> Outdoor robot perception &amp; planning</li>
                      <li><span>03</span> Local-first RAG &amp; developer tooling</li>
                      <li><span>04</span> Embedded sensing &amp; automation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Unique procedural biome edge into compact Field Manifesto */}
        <BiomeEdge seed={101} from="#ead9bc" to="#14231a" variant="torn" height={68} ridge="rgba(201,130,41,0.22)" />

        {/* WORKING NOTES / MANIFESTO (inspired by old portfolio README) */}
        <section id="manifesto" className="chapter forest-surface manifesto-chapter">
          <div className="wrap reveal">
            <div className="chapter-bar dark">
              <span className="chapter-code light">FIELD LOG / README</span>
              <span className="chapter-loc light">STATUS: OPEN TO WORK · PYTHON · C · FLASK · OLLAMA</span>
            </div>

            <div className="manifesto-grid">
              <div className="manifesto-lead-col">
                <span className="mono-label amber">Perpetual Debugger</span>
                <h2 className="manifesto-motto">
                  Build. Break.<br /><em>Learn. Repeat.</em>
                </h2>
              </div>

              <div className="manifesto-copy-col">
                <p className="manifesto-statement">
                  I like backends more than frontends, terminals more than GUIs, and real problems more than toy problems.
                </p>
                <p className="manifesto-body">
                  I&rsquo;ve led teams at hackathons, built an offline AI assistant inspired by JARVIS, and started a patent-pending ESP32 project to cut wasted electricity using occupancy logic. This journal is a work in progress, much like me &mdash; bugs are features. Mostly.
                </p>
                <dl className="manifesto-index" aria-label="Archive directory">
                  <div><dt>about-me/</dt><dd>Observer &amp; background</dd></div>
                  <div><dt>projects/</dt><dd>06 full plates + earlier archive</dd></div>
                  <div><dt>skills/</dt><dd>Languages, backend, AI &amp; systems</dd></div>
                  <div><dt>hobbies/</dt><dd>Chess, ghazals &amp; photography</dd></div>
                  <div><dt>cp/</dt><dd>DSA &amp; competitive programming</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Unique procedural biome edge into folio Field Key */}
        <BiomeEdge seed={207} from="#14231a" to="#e2d1b1" variant="topo" height={58} ridge="rgba(235,224,198,0.22)" />

        {/* CHAPTER 02 — THE WORKBENCH (Dichotomous Field Key + Archive Index) */}
        <section id="key" className="chapter folio-surface workbench-chapter">
          <div className="wrap">
            <div className="chapter-bar">
              <span className="chapter-code">CH. 02 / THE WORKBENCH</span>
              <span className="chapter-loc">06 DOCUMENTED PLATES · INTERACTIVE KEY</span>
            </div>
            <div className="chapter-intro-row reveal">
              <h2 className="chapter-title">
                A dichotomous key to the work.
              </h2>
              <p className="intro-aside">
                Like identifying an unfamiliar bird from two observable traits at a time, follow the branches below &mdash; or jump directly to any numbered plate in the archive.
              </p>
            </div>
            <div className="reveal">
              <Key />
            </div>
          </div>
        </section>

        {/* Unique procedural biome edge into deep forest WildID */}
        <BiomeEdge seed={313} from="#e2d1b1" to="#14231a" variant="canopy" height={74} ridge="rgba(62,78,38,0.42)" />

        {/* PLATE 01 OF 08 — WildID (Full-bleed deep rainforest canopy) */}
        <WildIdPlate hasRealOutput={hasWildIdOutput} />

        {/* Unique procedural biome edge into archival ornithology sheet */}
        <BiomeEdge seed={419} from="#14231a" to="#ead9bc" variant="torn" height={64} ridge="rgba(235,224,198,0.26)" />

        {/* PLATE 02 OF 08 — Bird Identification Web App (Full-bleed parchment sheet) */}
        <BirdIdPlate hasBirdPhoto={hasBirdPhoto} />

        {/* Unique procedural biome edge into blueprint laboratory */}
        <BiomeEdge seed={523} from="#ead9bc" to="#0d2236" variant="draft" height={70} ridge="rgba(164,200,228,0.34)" />

        {/* PLATE 03 OF 08 — Vision-Based Autonomous Navigation (Full-bleed blueprint lab) */}
        <RoverPlate hasRealOutput={hasUgvOutput} />

        {/* Unique procedural signal edge into dark terminal observatory */}
        <BiomeEdge seed={631} from="#0d2236" to="#0b1410" variant="signal" height={50} ridge="rgba(149,192,143,0.24)" />

        {/* PLATE 04 OF 08 — WhTUI (Full-bleed dark terminal observatory) */}
        <WhTuiPlate hasWhTuiShot={hasWhTuiShot} />

        {/* Unique procedural biome edge into archival RAG laboratory sheet */}
        <BiomeEdge seed={739} from="#0b1410" to="#ead9bc" variant="torn" height={66} ridge="rgba(235,224,198,0.24)" />

        {/* PLATE 05 OF 08 — G1Saathi (Full-bleed archival laboratory paper) */}
        <SaathiPlate hasArchitecture={hasArchitecture} />

        {/* PLATE 06 OF 08 — Smart Energy Optimisation (Full-bleed interactive room) */}
        <Room hasBoardPhoto={hasBoardPhoto} />

        {/* Unique procedural groove edge into walnut Music listening room */}
        <BiomeEdge seed={967} from="#e2d1b1" to="#1c1511" variant="groove" height={66} ridge="rgba(228,163,76,0.24)" />

        {/* PLATE 07 OF 08 — Music Taste (Live YouTube playlist crate) */}
        <MusicPlate playlist={playlistData} />

        {/* Unique procedural topo edge into deep teal live Codolio desk */}
        <BiomeEdge seed={1087} from="#1c1511" to="#163b3d" variant="topo" height={62} ridge="rgba(228,163,76,0.2)" />

        {/* PLATE 08 OF 08 — Competitive Coding (Live from Codolio API) */}
        <CodolioPlate initialData={codolioData} profileUrl={CODOLIO_URL} />

        {/* Unique procedural biome edge back into archival parchment photography */}
        <BiomeEdge seed={1193} from="#163b3d" to="#ead9bc" variant="torn" height={70} ridge="rgba(235,224,198,0.24)" />

        {/* CHAPTER 05 — BEYOND THE SCREEN (Full-bleed archival paper & contact sheet) */}
        <section id="photography" className="chapter paper-surface photo-chapter">
          <div className="wrap">
            <div className="chapter-bar">
              <span className="chapter-code">CH. 05 / BEYOND THE SCREEN</span>
              <span className="chapter-loc">FIELD PHOTOGRAPHY · BIRDING · ASTRONOMY · TRAVEL</span>
            </div>

            <div className="photo-intro reveal">
              <div>
                <h2 className="chapter-title">Off duty, still observing.</h2>
                <p className="body-lead">
                  A research journal shouldn&rsquo;t be all schematics. Below are dedicated gallery plates alongside reserved 35mm contact frames for my own field photographs, birding captures, and night-sky shots.
                </p>
              </div>
              <ul className="interest-ledger" aria-label="Personal interests">
                <li><span>01</span> Wildlife photography</li>
                <li><span>02</span> Bird watching &amp; field ID</li>
                <li><span>03</span> Astronomy &amp; night skies</li>
                <li><span>04</span> Travel, DIY electronics &amp; ghazals</li>
              </ul>
            </div>

            {/* Unique dedicated gallery slots (zero repeats from hero) */}
            <div className="editorial-contact-grid reveal">
              <figure className="ec-wide">
                <div className="ec-img-wrap">
                  {hasPhoto1 ? (
                    <img src={`/assets/${assets.photo1.file}`} alt={assets.photo1.alt} />
                  ) : (
                    <AssetSlot
                      file={assets.photo1.file}
                      ratio="16/10"
                      label="Gallery Plate A · Wide Study"
                      brief={assets.photo1.note}
                      tone="paper"
                    />
                  )}
                </div>
                <figcaption>
                  <span>PLATE A · Wide Canopy / Habitat Study</span>
                  <span>{hasPhoto1 ? "public/assets/photo-01.jpg" : "Awaiting public/assets/photo-01.jpg"}</span>
                </figcaption>
              </figure>
              <figure className="ec-tall">
                <div className="ec-img-wrap">
                  {hasPhoto2 ? (
                    <img src={`/assets/${assets.photo2.file}`} alt={assets.photo2.alt} />
                  ) : (
                    <AssetSlot
                      file={assets.photo2.file}
                      ratio="3/4"
                      label="Gallery Plate B · Vertical"
                      brief={assets.photo2.note}
                      tone="paper"
                    />
                  )}
                </div>
                <figcaption>
                  <span>PLATE B · Vertical Trail Study</span>
                  <span>{hasPhoto2 ? "public/assets/photo-02.jpg" : "Awaiting public/assets/photo-02.jpg"}</span>
                </figcaption>
              </figure>
              <figure className="ec-square">
                <div className="ec-img-wrap">
                  {hasPhoto3 ? (
                    <img src={`/assets/${assets.photo3.file}`} alt={assets.photo3.alt} />
                  ) : (
                    <AssetSlot
                      file={assets.photo3.file}
                      ratio="1/1"
                      label="Gallery Plate C · Square"
                      brief={assets.photo3.note}
                      tone="paper"
                    />
                  )}
                </div>
                <figcaption>
                  <span>PLATE C · Horizon / Night Sky</span>
                  <span>{hasPhoto3 ? "public/assets/photo-03.jpg" : "Awaiting public/assets/photo-03.jpg"}</span>
                </figcaption>
              </figure>
            </div>

            {/* Tasteful 35mm darkroom film strip for Hanshal's OWN forthcoming uploads */}
            <div className="film-strip reveal">
              <div className="film-strip-head">
                <span className="mono-label">Reserved Roll · Own Photographs Only</span>
              </div>
              <div className="film-frames">
                {fieldSlots.map((slot) => (
                  <figure key={slot.id} className="film-slot">
                    <div className={`film-aperture ${slot.ratioClass} ${slot.ready ? "has-photo" : ""}`}>
                      {slot.ready ? (
                        <img src={`/assets/${slot.meta.file}`} alt={slot.meta.alt} />
                      ) : (
                        <div className="film-empty">
                          <span className="film-code">{slot.meta.file}</span>
                          <p>{slot.meta.note}</p>
                        </div>
                      )}
                    </div>
                    <figcaption>
                      <span>{slot.frame}</span>
                      <span>{slot.ready ? "Loaded" : "Awaiting upload"}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* MARGINALIA — HOBBIES (Chess, Ghazals, Photography from old portfolio) */}
        <section id="hobbies" className="chapter folio-surface hobbies-chapter">
          <div className="wrap reveal">
            <div className="chapter-bar">
              <span className="chapter-code">CH. 06 / MARGINALIA &amp; HOBBIES</span>
              <span className="chapter-loc">CHESS · GHAZALS · PHOTOGRAPHY</span>
            </div>

            <div className="chapter-intro-row">
              <h2 className="chapter-title">Quiet habits that sharpen the eye.</h2>
            </div>

            <div className="hobbies-triptych">
              <article className="hobby-col">
                <div className="hobby-glyph" aria-hidden="true">
                  <svg viewBox="0 0 80 80">
                    {[0, 1, 2, 3].map((r) =>
                      [0, 1, 2, 3].map((c) => (
                        <rect
                          key={`${r}-${c}`}
                          x={8 + c * 16}
                          y={8 + r * 16}
                          width="16"
                          height="16"
                          fill={(r + c) % 2 === 0 ? "#172119" : "rgba(23,33,25,0.08)"}
                          stroke="rgba(23,33,25,0.22)"
                          strokeWidth="0.8"
                        />
                      ))
                    )}
                  </svg>
                </div>
                <span className="mono-label">01 / Strategy</span>
                <h3>Chess</h3>
                <p>
                  Pattern recognition, patience, and reading the board calmly before moving. The closest game I know to debugging an unfamiliar system.
                </p>
              </article>

              <article className="hobby-col">
                <div className="hobby-glyph" aria-hidden="true">
                  <svg viewBox="0 0 80 80">
                    <path d="M18 58 Q36 16 62 20 Q46 46 28 54 Z" fill="none" stroke="#7b3b21" strokeWidth="2" />
                    <line x1="16" y1="62" x2="62" y2="20" stroke="#172119" strokeWidth="1.5" />
                    <line x1="16" y1="66" x2="54" y2="66" stroke="rgba(23,33,25,0.35)" strokeWidth="1.2" />
                    <circle cx="62" cy="20" r="3" fill="#c98229" />
                  </svg>
                </div>
                <span className="mono-label">02 / Listening</span>
                <h3>Late-Night Music</h3>
                <p>
                  Live ghazals, classic playback, and quiet melodies &mdash; the rotation playing beside late debugging sessions.
                </p>
                <a href="#music" className="hobby-link">Open Plate 07 ↑</a>
              </article>

              <article className="hobby-col">
                <div className="hobby-glyph" aria-hidden="true">
                  <svg viewBox="0 0 80 80">
                    <rect x="10" y="22" width="60" height="40" rx="2" fill="none" stroke="#172119" strokeWidth="1.8" />
                    <path d="M28 22 L33 14 H47 L52 22" fill="none" stroke="#172119" strokeWidth="1.6" />
                    <circle cx="40" cy="42" r="12" fill="none" stroke="#c98229" strokeWidth="1.8" />
                    <circle cx="40" cy="42" r="4.5" fill="#172119" />
                  </svg>
                </div>
                <span className="mono-label">03 / Light</span>
                <h3>Photography</h3>
                <p>
                  Wildlife, canopy birds, hills, and night skies &mdash; learning to wait for natural light rather than forcing a frame.
                </p>
                <a href="#photography" className="hobby-link">View contact sheet ↑</a>
              </article>
            </div>
          </div>
        </section>

        {/* CHAPTER 07 — THE RECORD (Ledger, Education & Technical Catalog) */}
        <section id="record" className="chapter paper-surface record-chapter">
          <div className="wrap">
            <div className="chapter-bar">
              <span className="chapter-code">CH. 07 / THE RECORD</span>
              <span className="chapter-loc">RECOGNITION · EDUCATION · TECHNICAL CATALOG</span>
            </div>

            <div className="record-grid reveal">
              <div className="record-left">
                <h2 className="chapter-title">On record.</h2>
                <ol className="recognition-ledger">
                  {recognition.map(([date, title], i) => (
                    <li key={title}>
                      <span className="rec-idx">0{i + 1}</span>
                      <div className="rec-body">
                        <p>{title}</p>
                        <span className="rec-date">{date || "Ongoing / Archive"}</span>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="education-block">
                  <span className="mono-label">Education</span>
                  <h3>B.Tech, Computer Science &amp; Engineering (AI &amp; ML)</h3>
                  <p>Ramdeobaba University, Nagpur · Expected graduation 2028</p>
                </div>
              </div>

              <div className="record-right">
                <div className="catalog-card">
                  <div className="catalog-head">
                    <span className="mono-label">Technical Index</span>
                    <span className="mono-label muted">Verified stack</span>
                  </div>
                  <dl className="skills-catalog">
                    {skills.map(([category, list]) => (
                      <div key={category}>
                        <dt>{category}</dt>
                        <dd>{list}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* RESUME / CURRICULUM VITAE DOWNLOAD */}
        <section id="resume" className="chapter forest-surface resume-chapter">
          <div className="wrap reveal">
            <div className="chapter-bar dark">
              <span className="chapter-code light">DOSSIER / CURRICULUM VITAE</span>
              <span className="chapter-loc light">PDF · 2 PAGES · 377 KB</span>
            </div>

            <div className="resume-grid">
              <div className="resume-copy">
                <span className="mono-label amber">For Recruiters &amp; Collaborators</span>
                <h2 className="chapter-title light">Take the full dossier with you.</h2>
                <p className="intro-aside light">
                  Education, technical stack, project architecture notes, competitive programming, and certifications in a clean two-page printable PDF.
                </p>
              </div>

              <div className="resume-card">
                <div className="resume-card-meta">
                  <span className="mono-label amber">Hanshal_Resume.pdf</span>
                  <span className="mono-label cp-muted">B.Tech CSE (AI/ML) · 2028</span>
                </div>
                <p className="resume-card-note">
                  Backend Engineer · AI/ML Systems · Competitive Programmer · Ramdeobaba University, Nagpur.
                </p>
                <div className="resume-actions">
                  <a
                    href="/Hanshal_Resume.pdf"
                    download="Hanshal_Resume.pdf"
                    className="journal-btn resume-primary"
                  >
                    Download Resume (PDF) ↓
                  </a>
                  <a
                    href="/Hanshal_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="journal-btn resume-secondary"
                  >
                    Preview in Tab ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 08 — DISPATCH & DIRECT LINKS */}
        <section id="links" className="chapter folio-surface links-chapter">
          <div className="wrap reveal">
            <div className="chapter-bar">
              <span className="chapter-code">CH. 08 / DISPATCH &amp; LINKS</span>
              <span className="chapter-loc">05 CHANNELS · DIRECT CONTACT</span>
            </div>

            <div className="chapter-intro-row">
              <h2 className="chapter-title">Find me across the wire.</h2>
              <p className="intro-aside">
                Whether you want to talk systems, collaborate on a hackathon or research idea, or just say hello &mdash; pick whichever channel suits you best.
              </p>
            </div>

            <ul className="links-ledger" aria-label="Direct contact links">
              <li>
                <a
                  href="https://api.whatsapp.com/send/?phone=919748765621&text=Hi%2C+Came+across+your+portfolio%21+Would+love+to+network%21&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="lnk-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M9.4 9.1c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.1.2-.1.4 0 .6a6.4 6.4 0 0 0 2.7 2.3c.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .4-.2 1.2-.9 1.6-.6.4-1.5.5-2.6.1a9.4 9.4 0 0 1-4.8-4.2c-.6-1-.9-2-.7-2.8.1-.4.3-.6.4-.7Z" fill="currentColor" /></svg>
                  </span>
                  <span className="lnk-body">
                    <span className="mono-label">01 / Instant Message</span>
                    <strong>WhatsApp</strong>
                    <small>Starts with a quick networking intro</small>
                  </span>
                  <span className="lnk-meta">+91 97487 65621</span>
                  <span className="lnk-arrow" aria-hidden="true">↗</span>
                </a>
              </li>

              <li>
                <a href="mailto:hanshalbobate2006@gmail.com">
                  <span className="lnk-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M3.5 6.5 12 13l8.5-6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <span className="lnk-body">
                    <span className="mono-label">02 / Correspondence</span>
                    <strong>Email</strong>
                    <small>Best for internships, projects &amp; longer notes</small>
                  </span>
                  <span className="lnk-meta">hanshalbobate2006@gmail.com</span>
                  <span className="lnk-arrow" aria-hidden="true">↗</span>
                </a>
              </li>

              <li>
                <a href="https://github.com/HanshalBobate" target="_blank" rel="noreferrer">
                  <span className="lnk-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-2.85 17.54c.45.08.62-.2.62-.43v-1.5c-2.5.54-3.03-1.2-3.03-1.2-.4-1.03-.99-1.3-.99-1.3-.81-.56.06-.55.06-.55.9.06 1.37.92 1.37.92.8 1.36 2.09.97 2.6.74.08-.58.31-.97.57-1.19-2-.23-4.1-1-4.1-4.44 0-.98.35-1.79.92-2.42-.09-.23-.4-1.14.09-2.38 0 0 .75-.24 2.47.92a8.6 8.6 0 0 1 4.5 0c1.71-1.16 2.46-.92 2.46-.92.49 1.24.18 2.15.09 2.38.58.63.92 1.44.92 2.42 0 3.45-2.1 4.21-4.11 4.43.32.28.61.82.61 1.66v2.46c0 .24.16.52.62.43A9 9 0 0 0 12 3Z" fill="currentColor" /></svg>
                  </span>
                  <span className="lnk-body">
                    <span className="mono-label">03 / Source Code</span>
                    <strong>GitHub</strong>
                    <small>Repositories, prototypes &amp; experiments</small>
                  </span>
                  <span className="lnk-meta">@HanshalBobate</span>
                  <span className="lnk-arrow" aria-hidden="true">↗</span>
                </a>
              </li>

              <li>
                <a href="https://www.linkedin.com/in/hanshal-bobate" target="_blank" rel="noreferrer">
                  <span className="lnk-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M8 10.5V17M8 7.5v.01M12 17v-3.6a2 2 0 0 1 4 0V17M12 10.5v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <span className="lnk-body">
                    <span className="mono-label">04 / Professional</span>
                    <strong>LinkedIn</strong>
                    <small>Experience, hackathons &amp; networking</small>
                  </span>
                  <span className="lnk-meta">/in/hanshal-bobate</span>
                  <span className="lnk-arrow" aria-hidden="true">↗</span>
                </a>
              </li>

              <li>
                <a href="https://www.instagram.com/followers.exe_failed" target="_blank" rel="noreferrer">
                  <span className="lnk-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" /></svg>
                  </span>
                  <span className="lnk-body">
                    <span className="mono-label">05 / Off Duty</span>
                    <strong>Instagram</strong>
                    <small>Photography, birding &amp; field moments</small>
                  </span>
                  <span className="lnk-meta">@followers.exe_failed</span>
                  <span className="lnk-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      {/* Panoramic Dynamic Mountain Sunset Footer */}
      <FooterScene hasFooterBird={hasFooterBird} />
    </>
  );
}
