"use client";
import { useEffect, useRef } from "react";

type RGB = [number, number, number];
type Props = {
  pal: {
    skyTop: RGB; skyMid: RGB; skyHor: RGB; mist: RGB; mistA: number;
    ridge: RGB[]; rim: RGB; rimA: number; sunCore: RGB; sunGlow: RGB; starsA: number;
  };
  /** time of day, 0 to 24 */
  hour: number;
};

const smooth = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// heights are measured from the bottom, so low values sit behind the hills
function orbit(hour: number) {
  const st = (hour - 5.2) / 14.4;
  const mt = ((hour - 18.4 + 24) % 24) / 12;
  const sun = { x: 0.16 + 0.52 * st, y: 0.42 + 0.49 * Math.sin(st * Math.PI) };
  const moon = { x: 0.24 + 0.52 * mt, y: 0.38 + 0.4 * Math.sin(mt * Math.PI) };
  return { sun, moon, dayA: smooth(0.36, 0.6, sun.y), moonA: smooth(0.4, 0.58, moon.y) };
}

// Sun rays schedule:
//   off before 06:18 (6.30) -> fades up to 1.0 -> 0.5 at 09:40 (9.667) ->
//   stays 0.5 until 15:00 -> rises back to 1.0 -> disappears at 19:02 (19.033)
function raysOpacity(hour: number) {
  const h = ((hour % 24) + 24) % 24;
  const start = 6 + 18 / 60;      // 06:18
  const fullAm = 6 + 50 / 60;     // 06:50
  const dimStart = 9 + 10 / 60;   // 09:10
  const halfAm = 9 + 40 / 60;     // 09:40
  const halfPm = 15.0;            // 15:00
  const fullPm = 15 + 30 / 60;    // 15:30
  const fadeStart = 18 + 20 / 60; // 18:20
  const end = 19 + 2 / 60;        // 19:02

  if (h < start || h > end) return 0;
  if (h < fullAm) return smooth(start, fullAm, h);
  if (h < dimStart) return 1;
  if (h < halfAm) return 1 - 0.5 * smooth(dimStart, halfAm, h);
  if (h <= halfPm) return 0.5;
  if (h < fullPm) return 0.5 + 0.5 * smooth(halfPm, fullPm, h);
  if (h < fadeStart) return 1;
  return 1 - smooth(fadeStart, end, h);
}

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 res, sun, moon, cam;
uniform float time, mistA, rimA, starsA, dayA, moonA, raysA;
uniform vec3 skyTop, skyMid, skyHor, mist, rim, sunCore, sunGlow;
uniform vec3 ridge[5];

float hash(vec2 p){
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.5;
  }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / res;        // origin bottom left
  float asp = res.x / res.y;
  vec2 p = vec2(uv.x * asp, uv.y);
  vec2 s = vec2(sun.x * asp, sun.y);
  vec2 m = vec2(moon.x * asp, moon.y);
  float d = length(p - s);
  float md = length(p - m);
  vec2 key = mix(m, s, dayA);

  // atmosphere: dense and bright near the horizon
  vec3 col = mix(skyHor, skyMid, smoothstep(0.40, 0.70, uv.y));
  col = mix(col, skyTop, smoothstep(0.62, 1.0, uv.y));

  // stars with gentle twinkle
  vec2 cell = floor(gl_FragCoord.xy / 3.0);
  float star = step(0.997, hash(cell));
  col += star * starsA * smoothstep(0.5, 0.8, uv.y)
       * (0.55 + 0.45 * sin(time * 1.5 + hash(cell + 7.0) * 40.0));

  // forward scattering around the sun
  col += sunGlow * dayA * (0.42 * exp(-d * 3.2) + 0.30 * exp(-d * 11.0));

  // wind-stretched clouds, lit from the side facing the light
  vec2 c = vec2(p.x * 1.4 + time * 0.006, uv.y * 6.0);
  float n = fbm(c + fbm(c * 0.7));
  float cloud = smoothstep(0.48, 0.82, n) * smoothstep(0.48, 0.70, uv.y);
  float lit = clamp((n - fbm(c + normalize(key - p + 0.001) * 0.25)) * 3.0 + 0.5, 0.0, 1.0);
  vec3 cloudCol = mix(skyTop * 0.75, mix(skyHor, rim, 0.45) * 1.12, lit);
  cloudCol += sunGlow * exp(-d * 3.0) * 0.35 * dayA;
  col = mix(col, cloudCol, cloud * 0.72);

  // sun disc and cratered moon, each hidden later by the ridges
  float edge = 2.0 / res.y;
  float sd = (1.0 - smoothstep(0.034 - edge, 0.034 + edge, d)) * smoothstep(0.0, 0.2, dayA);
  col = mix(col, mix(vec3(1.0), sunCore, smoothstep(0.0, 0.034, d)), sd * (1.0 - cloud * 0.6));
  float mdisc = (1.0 - smoothstep(0.028 - edge, 0.028 + edge, md)) * moonA;
  vec3 face = vec3(0.86, 0.92, 0.98) * (0.72 + 0.4 * fbm((p - m) * 90.0));
  col = mix(col, face, mdisc * (1.0 - cloud * 0.6));
  col += vec3(0.47, 0.63, 0.78) * moonA * 0.16 * exp(-md * 9.0);

  // mountains, far to near
  for (int i = 0; i < 5; i++) {
    float k = float(i);
    float base = i == 0 ? 0.53 : i == 1 ? 0.46 : i == 2 ? 0.39 : i == 3 ? 0.29 : 0.18;
    float x = p.x + k * 17.3 + cam.x * (k + 1.0) * 0.016;
    float h = base + (fbm(vec2(x * (1.1 + k * 0.15), k * 9.0)) - 0.5) * (0.30 - k * 0.025);
    float v = (uv.x - 0.56) / 0.16;
    h -= 0.04 * exp(-v * v); // central valley
    h += cam.y * (k - 2.0) * 0.006;
    // tree canopy: clumps plus pointed crowns, larger when nearer
    float f = 150.0 - k * 22.0;
    float tree = noise(vec2(x * f, k)) * (1.0 - abs(fract(x * f * 0.9) - 0.5));
    h += (tree + noise(vec2(x * f * 0.35, k + 3.0)) - 0.7) * (0.004 + k * 0.0045);

    float mask = smoothstep(-1.2 / res.y, 1.2 / res.y, h - uv.y);
    float depth = max(h - uv.y, 0.0);

    float tex = fbm(vec2(x * (45.0 - k * 5.0), uv.y * (90.0 - k * 10.0)));
    float slope = fbm(vec2(x * 7.0 + depth * 9.0, uv.y * 5.0));
    vec3 land = ridge[i] * (0.72 + 0.34 * tex + 0.28 * slope);
    // backlit crest
    land += rim * rimA * exp(-depth * 90.0) * (dayA * exp(-abs(p.x - s.x) * 1.8) + (1.0 - dayA) * moonA * exp(-abs(p.x - m.x) * 1.8)) * (0.5 + tex) * 0.8;
    // aerial perspective
    vec3 air = mix(skyHor, mist, 0.5) + sunGlow * exp(-d * 2.5) * 0.25 * dayA;
    land = mix(land, air, (4.0 - k) * 0.115);
    // drifting mist pooled in the valleys
    float fog = fbm(vec2(p.x * 2.2 - time * 0.012 * (k + 1.0), uv.y * 11.0 + k));
    land = mix(land, air, clamp(smoothstep(0.015, 0.17, depth) * fog * mistA * (1.5 - k * 0.27), 0.0, 0.85));

    col = mix(col, land, mask);
  }

  // shimmering sun rays spilling over the ridges
  vec2 dir = (p - s) / max(d, 0.001);
  float rays = smoothstep(0.45, 0.85, fbm(dir * 7.0 + vec2(time * 0.06, -time * 0.04)));
  col += sunGlow * rays * exp(-d * 2.6) * 0.28 * raysA;

  // lens response: veiling glare, vignette, tone rolloff, film grain
  col += sunGlow * exp(-d * 5.0) * 0.10 * dayA;
  col *= 1.0 - 0.28 * pow(length((uv - 0.5) * vec2(1.1, 0.8)), 2.0);
  col = mix(col, 1.0 - exp(-col * 2.2), 0.2);
  col += (hash(gl_FragCoord.xy) - 0.5) * 0.028;
  gl_FragColor = vec4(col, 1.0);
}`;

export default function RealisticSky(props: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const latest = useRef(props);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    latest.current = props;
    redraw.current();
  });

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl");
    if (!canvas || !gl) return;

    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const norm = (c: RGB) => c.map((v) => v / 255);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    let raf = 0;
    let last = 0;

    // pointer position, eased, plus a slow idle camera drift
    const aim = { x: 0, y: 0 };
    const cam = { x: 0, y: 0 };
    const move = (e: PointerEvent) => {
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!still) window.addEventListener("pointermove", move, { passive: true });

    const draw = (ms = performance.now()) => {
      const { pal, hour } = latest.current;
      const o = orbit(hour);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(u("res"), w, h);
      gl.uniform2f(u("sun"), o.sun.x, o.sun.y);
      gl.uniform2f(u("moon"), o.moon.x, o.moon.y);
      gl.uniform1f(u("dayA"), o.dayA);
      gl.uniform1f(u("moonA"), o.moonA);
      gl.uniform1f(u("raysA"), raysOpacity(hour));
      gl.uniform1f(u("time"), still ? 0 : ms / 1000);
      const t = still ? 0 : ms / 1000;
      cam.x += (aim.x + Math.sin(t * 0.12) * 1.5 - cam.x) * 0.06;
      cam.y += (aim.y - cam.y) * 0.06;
      gl.uniform2f(u("cam"), cam.x, cam.y);
      for (const k of ["mistA", "rimA", "starsA"] as const) gl.uniform1f(u(k), pal[k]);
      for (const k of ["skyTop", "skyMid", "skyHor", "mist", "rim", "sunCore", "sunGlow"] as const)
        gl.uniform3fv(u(k), norm(pal[k]));
      gl.uniform3fv(u("ridge"), pal.ridge.flatMap(norm));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    // about 24 fps, and only while the footer is on screen
    const loop = (ms: number) => {
      if (ms - last > 41) { draw(ms); last = ms; }
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => draw());
    ro.observe(canvas);
    redraw.current = () => { if (visible) draw(); };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      io.disconnect();
      ro.disconnect();
      redraw.current = () => {};
      gl.deleteProgram(prog);
    };
  }, []);

  return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
}
