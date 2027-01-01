"use client";
import { useEffect, useState } from "react";
import RealisticSky from "./RealisticSky";
import BiomeEdge from "./BiomeEdge";

type RGB = [number, number, number];
type Keyframe = {
  h: number;
  skyTop: RGB;
  skyMid: RGB;
  skyHor: RGB;
  mist: RGB;
  mistA: number;
  ridge: [RGB, RGB, RGB, RGB, RGB]; // far -> foreground
  rim: RGB;
  rimA: number;
  sunCore: RGB;
  sunGlow: RGB;
  ringA: number;
  starsA: number;
};

const KEYS: Keyframe[] = [
  {
    h: 0,
    skyTop: [6, 13, 22],
    skyMid: [11, 23, 36],
    skyHor: [20, 38, 52],
    mist: [24, 42, 54],
    mistA: 0.42,
    ridge: [[18, 30, 38], [14, 26, 31], [11, 22, 24], [8, 17, 17], [10, 21, 15]],
    rim: [130, 168, 200],
    rimA: 0.14,
    sunCore: [220, 235, 250],
    sunGlow: [120, 160, 200],
    ringA: 0,
    starsA: 0.9,
  },
  {
    h: 4.8,
    skyTop: [12, 20, 34],
    skyMid: [34, 42, 62],
    skyHor: [96, 80, 92],
    mist: [120, 96, 98],
    mistA: 0.35,
    ridge: [[36, 42, 48], [26, 36, 38], [19, 30, 29], [14, 24, 20], [10, 21, 15]],
    rim: [232, 168, 134],
    rimA: 0.25,
    sunCore: [255, 230, 200],
    sunGlow: [242, 136, 92],
    ringA: 0.2,
    starsA: 0.45,
  },
  {
    h: 6.3, // Sunrise / Golden Hour
    skyTop: [88, 114, 122],
    skyMid: [198, 156, 118],
    skyHor: [252, 214, 146],
    mist: [248, 212, 158],
    mistA: 0.52,
    ridge: [[92, 102, 92], [68, 84, 72], [46, 66, 52], [24, 44, 32], [11, 23, 16]],
    rim: [255, 198, 112],
    rimA: 0.85,
    sunCore: [255, 252, 238],
    sunGlow: [255, 162, 72],
    ringA: 0.72,
    starsA: 0,
  },
  {
    h: 9.5, // Bright Morning Daylight
    skyTop: [86, 142, 188],
    skyMid: [152, 196, 224],
    skyHor: [222, 236, 238],
    mist: [220, 234, 226],
    mistA: 0.4,
    ridge: [[96, 136, 114], [72, 118, 88], [52, 98, 66], [32, 74, 46], [12, 28, 18]],
    rim: [255, 248, 214],
    rimA: 0.35,
    sunCore: [255, 255, 246],
    sunGlow: [255, 236, 178],
    ringA: 0.16,
    starsA: 0,
  },
  {
    h: 13.0, // Solar Noon — bright lush green hills
    skyTop: [70, 132, 186],
    skyMid: [138, 188, 222],
    skyHor: [216, 232, 238],
    mist: [214, 230, 222],
    mistA: 0.34,
    ridge: [[98, 140, 112], [74, 124, 86], [54, 108, 64], [34, 82, 46], [12, 29, 18]],
    rim: [255, 250, 224],
    rimA: 0.28,
    sunCore: [255, 255, 248],
    sunGlow: [255, 244, 196],
    ringA: 0.12,
    starsA: 0,
  },
  {
    h: 16.5, // Late Afternoon
    skyTop: [96, 132, 152],
    skyMid: [188, 186, 156],
    skyHor: [246, 218, 166],
    mist: [242, 216, 168],
    mistA: 0.44,
    ridge: [[92, 112, 96], [68, 92, 74], [46, 74, 54], [26, 50, 34], [11, 24, 16]],
    rim: [255, 214, 132],
    rimA: 0.55,
    sunCore: [255, 253, 238],
    sunGlow: [255, 190, 96],
    ringA: 0.42,
    starsA: 0,
  },
  {
    h: 18.0, // Reference Golden Sunset!
    skyTop: [122, 136, 126],
    skyMid: [216, 188, 134],
    skyHor: [252, 218, 154],
    mist: [236, 206, 152],
    mistA: 0.5,
    ridge: [[92, 102, 86], [68, 82, 66], [46, 64, 48], [24, 42, 29], [11, 23, 15]],
    rim: [255, 186, 86],
    rimA: 0.92,
    sunCore: [255, 252, 236],
    sunGlow: [255, 138, 48],
    ringA: 0.85,
    starsA: 0,
  },
  {
    h: 19.4, // Dusk / Ember Twilight
    skyTop: [18, 28, 42],
    skyMid: [66, 52, 58],
    skyHor: [188, 98, 56],
    mist: [148, 84, 58],
    mistA: 0.36,
    ridge: [[42, 42, 42], [30, 34, 32], [22, 28, 24], [14, 22, 18], [10, 21, 15]],
    rim: [242, 122, 62],
    rimA: 0.5,
    sunCore: [255, 204, 150],
    sunGlow: [232, 84, 38],
    ringA: 0.52,
    starsA: 0.32,
  },
  {
    h: 21.0,
    skyTop: [7, 15, 26],
    skyMid: [13, 26, 40],
    skyHor: [22, 42, 58],
    mist: [26, 44, 56],
    mistA: 0.4,
    ridge: [[19, 31, 40], [15, 27, 32], [11, 22, 24], [8, 17, 17], [10, 21, 15]],
    rim: [130, 168, 200],
    rimA: 0.14,
    sunCore: [220, 235, 250],
    sunGlow: [120, 160, 200],
    ringA: 0,
    starsA: 0.85,
  },
  {
    h: 24,
    skyTop: [6, 13, 22],
    skyMid: [11, 23, 36],
    skyHor: [20, 38, 52],
    mist: [24, 42, 54],
    mistA: 0.42,
    ridge: [[18, 30, 38], [14, 26, 31], [11, 22, 24], [8, 17, 17], [10, 21, 15]],
    rim: [130, 168, 200],
    rimA: 0.14,
    sunCore: [220, 235, 250],
    sunGlow: [120, 160, 200],
    ringA: 0,
    starsA: 0.9,
  },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpRGB = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(lerp(a[0], b[0], t)),
  Math.round(lerp(a[1], b[1], t)),
  Math.round(lerp(a[2], b[2], t)),
];
const rgbStr = (c: RGB, a = 1) =>
  a >= 1 ? `rgb(${c[0]}, ${c[1]}, ${c[2]})` : `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a.toFixed(3)})`;

function samplePalette(hour: number) {
  const h = ((hour % 24) + 24) % 24;
  let k0 = KEYS[0];
  let k1 = KEYS[KEYS.length - 1];
  for (let i = 0; i < KEYS.length - 1; i++) {
    if (h >= KEYS[i].h && h <= KEYS[i + 1].h) {
      k0 = KEYS[i];
      k1 = KEYS[i + 1];
      break;
    }
  }
  const span = k1.h - k0.h || 1;
  const rawT = (h - k0.h) / span;
  const t = rawT * rawT * (3 - 2 * rawT); // smoothstep

  return {
    skyTop: lerpRGB(k0.skyTop, k1.skyTop, t),
    skyMid: lerpRGB(k0.skyMid, k1.skyMid, t),
    skyHor: lerpRGB(k0.skyHor, k1.skyHor, t),
    mist: lerpRGB(k0.mist, k1.mist, t),
    mistA: lerp(k0.mistA, k1.mistA, t),
    ridge: [0, 1, 2, 3, 4].map((i) => lerpRGB(k0.ridge[i], k1.ridge[i], t)) as [RGB, RGB, RGB, RGB, RGB],
    rim: lerpRGB(k0.rim, k1.rim, t),
    rimA: lerp(k0.rimA, k1.rimA, t),
    sunCore: lerpRGB(k0.sunCore, k1.sunCore, t),
    sunGlow: lerpRGB(k0.sunGlow, k1.sunGlow, t),
    ringA: lerp(k0.ringA, k1.ringA, t),
    starsA: lerp(k0.starsA, k1.starsA, t),
  };
}

function getPhaseLabel(hour: number) {
  if (hour < 5) return "Night";
  if (hour < 6.7) return "Dawn";
  if (hour < 8.8) return "Sunrise";
  if (hour < 16.2) return "Daylight";
  if (hour < 18.8) return "Sunset";
  if (hour < 20.5) return "Dusk";
  return "Night";
}

// Deterministic seeded ridge generator producing constant organic forested mountain silhouettes
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeRidgePath(
  width: number,
  height: number,
  seed: number,
  baseY: number,
  amp: number,
  treeRoughness: number,
  samples = 180
) {
  const rand = seeded(seed);
  const g1 = Array.from({ length: 8 }, () => rand() * 2 - 1);
  const g2 = Array.from({ length: 18 }, () => rand() * 2 - 1);
  const g3 = Array.from({ length: 64 }, () => rand() * 2 - 1);
  const sample = (arr: number[], t: number) => {
    const x = t * (arr.length - 2);
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    return arr[i] + (arr[i + 1] - arr[i]) * u;
  };

  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = (t * width).toFixed(1);
    const macro = sample(g1, t) * 0.62 + sample(g2, t) * 0.28;
    const trees = sample(g3, t) * treeRoughness;
    // Slight central valley framing like the Satpura reference range
    const valleyDip = Math.exp(-Math.pow((t - 0.56) / 0.16, 2)) * 12;
    const y = baseY - macro * amp + trees + valleyDip;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M0,${height} L0,${pts[0].split(",")[1]} L${pts.join(" L")} L${width},${height} Z`;
}

function makeStars(count: number) {
  const rand = seeded(4242);
  return Array.from({ length: count }, () => ({
    x: rand() * 1600,
    y: rand() * 165,
    r: 0.6 + rand() * 1.15,
    o: 0.3 + rand() * 0.7,
  }));
}

export default function FooterScene({ hasFooterBird }: { hasFooterBird: boolean }) {
  // Default SSR render to the reference golden sunset (18:00) to avoid hydration flash;
  // immediately sync to the user's real device time on mount (and every 60s).
  const [hour, setHour] = useState<number>(18.0);
  const [timeLabel, setTimeLabel] = useState<string>("18:00");

  useEffect(() => {
    const update = () => {
      const override = new URLSearchParams(window.location.search).get("hour");
      if (override !== null && !Number.isNaN(Number(override))) {
        const h = ((Number(override) % 24) + 24) % 24;
        const total = Math.floor(h * 60);
        const pad = (n: number) => String(n).padStart(2, "0");
        setHour(h);
        setTimeLabel(`${pad(Math.floor(total / 60))}:${pad(total % 60)}`);
        return;
      }
      const now = new Date();
      setHour(now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600);
      setTimeLabel(
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })
      );
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const pal = samplePalette(hour);
  // Match RealisticSky's solar arc so the 10:00–14:00 optical ring & flare orbs align with the shader sun
  const st = (hour - 5.2) / 14.4;
  const sunX = (0.16 + 0.52 * st) * 100;
  const sunY = (1 - (0.42 + 0.49 * Math.sin(st * Math.PI))) * 100;
  const isMidday = hour >= 10 && hour <= 14;
  const flareDx = 50 - sunX;
  const flareDy = 52 - sunY;

  const phase = getPhaseLabel(hour);

  return (
    <footer id="contact" className="ref-footer">
      {/* Torn paper edge consistent with rest of the journal */}
      <BiomeEdge
        seed={1511}
        from="transparent"
        to="#e2d1b1"
        variant="torn"
        height={64}
        side="top"
        ridge="rgba(246, 236, 214, 0.58)"
        className="ref-footer-top-edge"
      />

      {/* Dynamic panoramic mountain & solar sky band (WebGL shader) */}
      <div
        className="ref-sky"
        style={{
          background: `linear-gradient(180deg, ${rgbStr(pal.skyTop)} 0%, ${rgbStr(pal.skyMid)} 52%, ${rgbStr(pal.skyHor)} 100%)`,
        }}
        aria-hidden="true"
      >
        <RealisticSky pal={pal} hour={hour} />

        {/* Subtle camera diffraction orange/red ring (10:00–14:00 only, 50% opacity) */}
        {isMidday && pal.ringA > 0.04 && (
          <div
            className="ref-sun-system"
            style={{ left: `${sunX}%`, top: `${sunY}%` }}
          >
            <div
              className="sun-optical-ring"
              style={{
                opacity: pal.ringA * 0.425,
                boxShadow: `0 0 18px 2px rgba(235, 92, 42, ${0.4 * pal.ringA}), inset 0 0 14px 2px rgba(255, 134, 58, ${0.34 * pal.ringA})`,
              }}
            />
          </div>
        )}

        {isMidday && pal.ringA > 0.12 && (
          <>
            <div
              className="flare-orb flare-1"
              style={{
                left: `${sunX + flareDx * 0.65}%`,
                top: `${sunY + flareDy * 0.55}%`,
                opacity: pal.ringA * 0.34,
              }}
            />
            <div
              className="flare-orb flare-2"
              style={{
                left: `${sunX + flareDx * 1.15}%`,
                top: `${sunY + flareDy * 0.85}%`,
                opacity: pal.ringA * 0.26,
              }}
            />
            <div
              className="flare-orb flare-3"
              style={{
                left: `${sunX + flareDx * 1.55}%`,
                top: `${sunY + flareDy * 1.05}%`,
                opacity: pal.ringA * 0.2,
              }}
            />
          </>
        )}

        {/* Smooth seamless fade into deep forest footer body */}
        <div className="ref-sky-fade" />
      </div>

      {/* Chroma-keyed transparent bird cutout popping cleanly over #0A170F */}
      {hasFooterBird && (
        <div className="ref-bird-layer" aria-hidden="true">
          <img src="/assets/footer-bird.png" alt="" />
        </div>
      )}

      {/* Main content matching reference layout */}
      <div className="wrap ref-footer-inner">
        <div className="ref-top-row">
          <div className="ref-brand-block">
            <svg className="ref-emblem" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="21" fill="none" stroke="#e4c279" strokeWidth="1.25" opacity="0.88" />
              <path d="M24 37 C24 27 16 21 12 18 C17 17 22 20 24 26 C26 20 31 17 36 18 C32 21 24 27 24 37 Z" fill="#e4c279" opacity="0.92" />
              <circle cx="24" cy="13" r="2.2" fill="#f3e6c8" />
            </svg>
            <span className="ref-vrule" aria-hidden="true" />
            <div>
              <span className="ref-brand-name">HANSHAL BOBATE</span>
              <span className="ref-brand-sub">RESEARCH · ENGINEERING · EXPLORATION</span>
            </div>
          </div>

          <div className="ref-top-right">
            <div className="ref-coords">
              <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true">
                <circle cx="14" cy="14" r="8.5" fill="none" stroke="#efe6d0" strokeWidth="1.1" opacity="0.85" />
                <line x1="14" y1="2" x2="14" y2="26" stroke="#efe6d0" strokeWidth="1" opacity="0.85" />
                <line x1="2" y1="14" x2="26" y2="14" stroke="#efe6d0" strokeWidth="1" opacity="0.85" />
                <circle cx="14" cy="14" r="1.8" fill="#efe6d0" />
              </svg>
              <span>21.1458° N<br />79.0882° E</span>
            </div>
          </div>
        </div>

        <div className="ref-cta-block">
          <div className="ref-status-pill">
            <span className="ref-status-dot" aria-hidden="true" />
            <span>CORRESPONDENCE · STATUS: <strong>OPEN TO WORK</strong></span>
          </div>

          <h2 className="ref-headline">
            Seen something <em>interesting?</em>
          </h2>
          <svg className="ref-brush" viewBox="0 0 380 18" aria-hidden="true">
            <path d="M4 11 C88 7, 198 12, 294 7 C334 5, 358 8, 376 6" fill="none" stroke="#d49334" strokeWidth="4.6" strokeLinecap="round" opacity="0.95" />
            <path d="M22 14 C122 11, 224 15, 352 9" fill="none" stroke="#e8b65e" strokeWidth="1.4" strokeLinecap="round" opacity="0.52" />
          </svg>

          <a className="ref-email-row" href="mailto:hanshalbobate2006@gmail.com">
            <svg viewBox="0 0 28 22" width="32" height="24" aria-hidden="true">
              <rect x="1.5" y="1.5" width="25" height="19" rx="2" fill="none" stroke="#dfa242" strokeWidth="1.8" />
              <path d="M2.5 3 14 12.2 25.5 3" fill="none" stroke="#dfa242" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>hanshalbobate2006@gmail.com</span>
          </a>

          <div className="ref-pills">
            <a
              className="ref-pill"
              href="https://api.whatsapp.com/send/?phone=919748765621&text=Hi%2C+Came+across+your+portfolio%21+Would+love+to+network%21&type=phone_number&app_absent=0"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9.4 9.1c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.1.2-.1.4 0 .6a6.4 6.4 0 0 0 2.7 2.3c.2.1.4.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .4-.2 1.2-.9 1.6-.6.4-1.5.5-2.6.1a9.4 9.4 0 0 1-4.8-4.2c-.6-1-.9-2-.7-2.8.1-.4.3-.6.4-.7Z" fill="currentColor" /></svg>
              <span>WHATSAPP</span>
              <span className="pill-arrow">↗</span>
            </a>

            <a className="ref-pill" href="https://github.com/HanshalBobate" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-2.85 17.54c.45.08.62-.2.62-.43v-1.5c-2.5.54-3.03-1.2-3.03-1.2-.4-1.03-.99-1.3-.99-1.3-.81-.56.06-.55.06-.55.9.06 1.37.92 1.37.92.8 1.36 2.09.97 2.6.74.08-.58.31-.97.57-1.19-2-.23-4.1-1-4.1-4.44 0-.98.35-1.79.92-2.42-.09-.23-.4-1.14.09-2.38 0 0 .75-.24 2.47.92a8.6 8.6 0 0 1 4.5 0c1.71-1.16 2.46-.92 2.46-.92.49 1.24.18 2.15.09 2.38.58.63.92 1.44.92 2.42 0 3.45-2.1 4.21-4.11 4.43.32.28.61.82.61 1.66v2.46c0 .24.16.52.62.43A9 9 0 0 0 12 3Z" fill="currentColor" /></svg>
              <span>GITHUB</span>
              <span className="pill-arrow">↗</span>
            </a>

            <a className="ref-pill" href="https://www.linkedin.com/in/hanshal-bobate" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M8 10.5V17M8 7.5v.01M12 17v-3.6a2 2 0 0 1 4 0V17M12 10.5v6.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span>LINKEDIN</span>
              <span className="pill-arrow">↗</span>
            </a>

            <a className="ref-pill" href="https://www.instagram.com/followers.exe_failed" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" /></svg>
              <span>INSTAGRAM</span>
              <span className="pill-arrow">↗</span>
            </a>

            <a className="ref-pill solid" href="#top">
              <span>BACK TO COVER ↑</span>
            </a>
          </div>
        </div>

        <div className="ref-bottom-bar">
          <span>
            Field Journal · Vol. 01 · Nagpur, India
            <em className="ref-solar-note" suppressHydrationWarning>
              {" "}· {phase} ({timeLabel})
            </em>
          </span>
        </div>
      </div>
    </footer>
  );
}
