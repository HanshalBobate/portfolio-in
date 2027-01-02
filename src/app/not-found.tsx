import type { Metadata } from "next";
import { getSubsiteMeta, listSubsiteSlugs, type SubsiteMeta } from "@/lib/subsites";

export const metadata: Metadata = {
  title: "404 · Route Not Found",
  description: "Off the map. Jump back to the main portfolio or any live subsite on hanshalbobate.in.",
  robots: { index: false, follow: true },
};

const NEON_COLORS = ["#d8ff00", "#ff2d78", "#00f0ff", "#ff7a00", "#b8ff3c"];

function MainPortfolioHero() {
  return (
    <div className="nf-hero nf-hero-main">
      <img
        src="/assets/ref/hero-forest.jpg"
        alt=""
        className="nf-hero-main-bg"
      />
      <div className="nf-hero-main-scrim" />
      <div className="nf-hero-main-nav">
        <span className="nf-hero-main-brand">HANSHAL BOBATE</span>
        <span className="nf-hero-main-coords">21.1458° N · 79.0882° E</span>
      </div>
      <div className="nf-hero-main-grid">
        <div className="nf-hero-main-copy">
          <span className="nf-hero-main-kicker">FIELD JOURNAL / VOL. 01</span>
          <h3 className="nf-hero-main-title">
            Between the wild<br />and the engineered.
          </h3>
          <p className="nf-hero-main-lede">
            Intelligent systems, field technology and the natural world.
          </p>
          <span className="nf-hero-main-cta">Explore My Work →</span>
          <div className="nf-hero-main-tags">
            <span>CSE (AI/ML)</span>
            <span>CV</span>
            <span>ROBOTICS</span>
          </div>
        </div>
        <div className="nf-hero-main-polaroid" aria-hidden="true">
          <img src="/assets/ref/tiger.jpg" alt="" />
        </div>
      </div>
    </div>
  );
}

function SubsiteHero({ site }: { site: SubsiteMeta }) {
  const heroSrc = site.hasHeroImage
    ? `/api/subsites/${encodeURIComponent(site.slug)}/hero`
    : null;

  switch (site.slug) {
    case "gym":
      return (
        <div className="nf-hero nf-hero-gym">
          {heroSrc && <img src={heroSrc} alt="" className="nf-hero-gym-bg" />}
          <div className="nf-hero-gym-scrim" />
          <div className="nf-hero-gym-copy">
            <span className="nf-hero-gym-badge">◆ NAGPUR&apos;S #1 FITNESS DESTINATION</span>
            <h3 className="nf-hero-gym-title">
              SK <span>CORE FITNESS</span>
            </h3>
            <p className="nf-hero-gym-tag">Build Strength. Build Confidence.</p>
            <div className="nf-hero-gym-actions">
              <span className="nf-hero-gym-cta">Join on WhatsApp</span>
              <span className="nf-hero-gym-ghost">View Plans →</span>
            </div>
          </div>
        </div>
      );

    case "hookedbyv":
      return (
        <div className="nf-hero nf-hero-hbv">
          <div className="nf-hero-hbv-copy">
            <span className="nf-hero-hbv-tag">Handcrafted with love ♡</span>
            <h3 className="nf-hero-hbv-title">
              Crochet<br />Creations
            </h3>
            <p className="nf-hero-hbv-script">that feel like warm home. ♡</p>
            <span className="nf-hero-hbv-cta">Shop Collection →</span>
            <div className="nf-hero-hbv-stats">
              <span><b>100%</b> Handmade</span>
              <span><b>4.9 ★</b> Gifting</span>
            </div>
          </div>
          <div className="nf-hero-hbv-media">
            {heroSrc && <img src={heroSrc} alt="" />}
          </div>
        </div>
      );

    case "nfc":
      return (
        <div className="nf-hero nf-hero-nfc">
          <div className="nf-hero-nfc-copy">
            <span className="nf-hero-nfc-brand">FIELD / NFC</span>
            <h3 className="nf-hero-nfc-title">
              Connect the physical and digital worlds.
            </h3>
            <p className="nf-hero-nfc-desc">
              NFC cards, tags and stands for business and brand engagement.
            </p>
            <div className="nf-hero-nfc-actions">
              <span className="nf-hero-nfc-cta">Explore products ↓</span>
              <span className="nf-hero-nfc-link">Compare tags ↗</span>
            </div>
          </div>
          <div className="nf-hero-nfc-media">
            {heroSrc && <img src={heroSrc} alt="" />}
          </div>
        </div>
      );

    case "saloon":
      return (
        <div className="nf-hero nf-hero-saloon">
          {heroSrc && <img src={heroSrc} alt="" className="nf-hero-saloon-bg" />}
          <div className="nf-hero-saloon-scrim" />
          <div className="nf-hero-saloon-copy">
            <h3 className="nf-hero-saloon-title">
              Own your<br />look.
            </h3>
            <p className="nf-hero-saloon-sub">We&apos;ll handle the details.</p>
            <div className="nf-hero-saloon-actions">
              <span className="nf-hero-saloon-cta">Book appointment</span>
              <span className="nf-hero-saloon-meta">Hudkeshwar · 10 AM–9 PM</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div
          className="nf-hero nf-hero-generic"
          style={{
            backgroundColor: site.bg,
            color: site.fg,
          }}
        >
          {heroSrc && <img src={heroSrc} alt="" className="nf-hero-generic-bg" />}
          <div className="nf-hero-generic-scrim" />
          <div className="nf-hero-generic-copy">
            <span
              className="nf-hero-generic-badge"
              style={{ backgroundColor: site.accent }}
            >
              /{site.slug}
            </span>
            <h3 className="nf-hero-generic-title">{site.h1}</h3>
            {site.description && (
              <p className="nf-hero-generic-desc">{site.description}</p>
            )}
          </div>
        </div>
      );
  }
}

export default function NotFound() {
  const subsites = listSubsiteSlugs()
    .map((slug) => getSubsiteMeta(slug))
    .filter((site): site is SubsiteMeta => site !== null);

  const totalSites = 1 + subsites.length;

  return (
    <main className="nf-shell">
      <div className="nf-marquee" aria-hidden="true">
        <div className="nf-marquee-track">
          <span>ERR_404 // ROUTE NOT FOUND</span>
          <span>★</span>
          <span>HANSHALBOBATE.IN</span>
          <span>★</span>
          <span>{totalSites} LIVE DESTINATIONS BELOW</span>
          <span>★</span>
          <span>ERR_404 // ROUTE NOT FOUND</span>
          <span>★</span>
          <span>HANSHALBOBATE.IN</span>
          <span>★</span>
          <span>{totalSites} LIVE DESTINATIONS BELOW</span>
          <span>★</span>
        </div>
      </div>

      <div className="nf-wrap">
        <header className="nf-header">
          <div className="nf-status-row">
            <span className="nf-pill nf-pill-pink">HTTP 404</span>
            <span className="nf-pill nf-pill-cyan">INDEX: {totalSites} SITES</span>
            <span className="nf-pill nf-pill-lime">STATUS: LOST</span>
          </div>

          <div className="nf-hero-row">
            <div>
              <h1 className="nf-404" aria-label="404">
                404
              </h1>
              <p className="nf-headline">
                THAT URL DOESN&apos;T EXIST.
              </p>
              <p className="nf-subcopy">
                Pick a live destination on <strong>hanshalbobate.in</strong> below — main portfolio plus every subsite currently deployed.
              </p>
            </div>
            <div className="nf-top-actions">
              <a href="/" className="nf-brut-btn">
                ← Back to Main Site
              </a>
            </div>
          </div>
        </header>

        <section aria-label="Live sites on hanshalbobate.in">
          <div className="nf-section-bar">
            <span>ALL LIVE SITES</span>
            <span>01 — {String(totalSites).padStart(2, "0")}</span>
          </div>

          <div className="nf-grid">
            <a
              href="/"
              className="nf-site-card nf-site-card-main"
              style={{ ["--nf-neon" as string]: NEON_COLORS[0] }}
            >
              <div className="nf-card-chrome">
                <span className="nf-card-idx">01</span>
                <span className="nf-card-path">hanshalbobate.in/</span>
                <span className="nf-card-go">OPEN ↗</span>
              </div>
              <MainPortfolioHero />
              <div className="nf-card-foot">
                <span className="nf-card-name">HANSHAL BOBATE — PORTFOLIO</span>
                <span className="nf-card-kind">MAIN SITE</span>
              </div>
            </a>

            {subsites.map((site, i) => {
              const color = NEON_COLORS[(i + 1) % NEON_COLORS.length];
              const idx = String(i + 2).padStart(2, "0");
              const shortTitle = site.title.split(/[—|]/)[0].trim().toUpperCase();
              return (
                <a
                  key={site.slug}
                  href={site.href}
                  className="nf-site-card"
                  style={{ ["--nf-neon" as string]: color }}
                >
                  <div className="nf-card-chrome">
                    <span className="nf-card-idx">{idx}</span>
                    <span className="nf-card-path">hanshalbobate.in/{site.slug}</span>
                    <span className="nf-card-go">OPEN ↗</span>
                  </div>
                  <SubsiteHero site={site} />
                  <div className="nf-card-foot">
                    <span className="nf-card-name">{shortTitle}</span>
                    <span className="nf-card-kind">SUBSITE</span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        <footer className="nf-footer">
          <span>HANSHALBOBATE.IN // 21.1458° N · 79.0882° E</span>
          <a href="/">HOME →</a>
        </footer>
      </div>
    </main>
  );
}
