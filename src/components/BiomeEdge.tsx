type Variant = "torn" | "canopy" | "topo" | "draft" | "groove" | "signal";

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise1D(seed: number, gridSize: number) {
  const rand = mulberry32(seed);
  const vals = Array.from({ length: gridSize + 2 }, () => rand() * 2 - 1);
  return (t: number) => {
    const x = t * gridSize;
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f); // smoothstep
    const a = vals[Math.min(i, vals.length - 1)];
    const b = vals[Math.min(i + 1, vals.length - 1)];
    return a + (b - a) * u;
  };
}

function fbm(
  t: number,
  octaves: { fn: (u: number) => number; amp: number }[]
) {
  let sum = 0;
  let norm = 0;
  for (const o of octaves) {
    sum += o.fn(t) * o.amp;
    norm += o.amp;
  }
  return sum / (norm || 1);
}

function buildEdgePath(
  width: number,
  height: number,
  seed: number,
  variant: Variant,
  samples: number,
  yOffset = 0,
  side: "bottom" | "top" = "bottom"
) {
  const octaves = (() => {
    switch (variant) {
      case "torn":
        return [
          { fn: makeNoise1D(seed + 11, 5), amp: 0.42 },
          { fn: makeNoise1D(seed + 29, 13), amp: 0.28 },
          { fn: makeNoise1D(seed + 53, 31), amp: 0.17 },
          { fn: makeNoise1D(seed + 89, 71), amp: 0.09 },
          { fn: makeNoise1D(seed + 137, 139), amp: 0.05 },
        ];
      case "canopy":
        return [
          { fn: makeNoise1D(seed + 17, 4), amp: 0.45 },
          { fn: makeNoise1D(seed + 41, 11), amp: 0.3 },
          { fn: makeNoise1D(seed + 73, 27), amp: 0.15 },
          { fn: makeNoise1D(seed + 113, 63), amp: 0.08 },
        ];
      case "topo":
        return [
          { fn: makeNoise1D(seed + 7, 3), amp: 0.52 },
          { fn: makeNoise1D(seed + 31, 8), amp: 0.3 },
          { fn: makeNoise1D(seed + 67, 17), amp: 0.14 },
        ];
      case "draft":
        return [
          { fn: makeNoise1D(seed + 13, 7), amp: 0.38 },
          { fn: makeNoise1D(seed + 47, 19), amp: 0.24 },
          { fn: makeNoise1D(seed + 97, 45), amp: 0.12 },
        ];
      case "groove":
        return [
          { fn: makeNoise1D(seed + 19, 6), amp: 0.44 },
          { fn: makeNoise1D(seed + 59, 14), amp: 0.24 },
          { fn: makeNoise1D(seed + 101, 29), amp: 0.1 },
        ];
      case "signal":
        return [
          { fn: makeNoise1D(seed + 23, 9), amp: 0.42 },
          { fn: makeNoise1D(seed + 61, 24), amp: 0.28 },
          { fn: makeNoise1D(seed + 107, 54), amp: 0.14 },
        ];
    }
  })();

  const rand = mulberry32(seed + 991);
  const phase = rand() * Math.PI * 2;
  const freq = variant === "groove" ? 2.6 : variant === "canopy" ? 1.8 : 1.3;
  const tilt = (rand() - 0.5) * 0.22; // gentle asymmetrical drift across viewport
  const mid = height * 0.5 + yOffset;
  const amp = height * (variant === "topo" ? 0.34 : variant === "signal" ? 0.28 : 0.4);

  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = (t * width).toFixed(1);
    let n = fbm(t, octaves);
    if (variant === "groove") {
      n = n * 0.72 + Math.sin(t * Math.PI * 2 * freq + phase) * 0.28;
    } else if (variant === "signal") {
      // subtle quantized terrace modulation for technical systems seam
      n = Math.round((n + 0.12 * Math.sin(t * Math.PI * 4 + phase)) * 6) / 6;
    } else if (variant === "canopy") {
      n = n + Math.sin(t * Math.PI * freq + phase) * 0.18;
    }
    const y = Math.max(2, Math.min(height - 2, mid + (n + (t - 0.5) * tilt) * amp));
    pts.push(`${x},${y.toFixed(1)}`);
  }

  if (side === "top") {
    return `M0,0 L${width},0 L${width},${pts[pts.length - 1].split(",")[1]} L${pts
      .slice()
      .reverse()
      .join(" L")} Z`;
  }
  return `M0,${height} L0,${pts[0].split(",")[1]} L${pts.join(" L")} L${width},${height} Z`;
}

export default function BiomeEdge({
  seed,
  from,
  to,
  variant = "torn",
  height = 68,
  ridge = "rgba(235, 224, 198, 0.28)",
  className = "",
  side = "bottom",
}: {
  seed: number;
  from: string;
  to: string;
  variant?: Variant;
  height?: number;
  ridge?: string;
  className?: string;
  side?: "bottom" | "top";
}) {
  const width = 1600;
  const samples = variant === "torn" ? 190 : variant === "signal" ? 160 : 140;
  const primary = buildEdgePath(width, height, seed, variant, samples, 0, side);
  const fiber = buildEdgePath(
    width,
    height,
    seed + 409,
    variant,
    samples,
    side === "bottom" ? -5.5 : 5.5,
    side
  );

  return (
    <div
      className={`biome-edge ${className}`}
      style={{ background: from, height: `clamp(${Math.round(height * 0.6)}px, ${(height / 16).toFixed(2)}vw, ${height}px)` }}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="biome-edge-svg"
      >
        <path d={fiber} fill={ridge} />
        <path d={primary} fill={to} />
      </svg>
    </div>
  );
}
