// Point clouds for /arhan: the particle field re-forms into one per section.
// Pure functions, 4 floats per point: x, y, z, tint (0 red, 1 indigo).
export type ShapeName = "cell" | "gears" | "market" | "aircraft" | "trophy" | "heart" | "aperture" | "soccer ball";
type P = [number, number, number, number];
type V3 = [number, number, number];
type Rand = () => number;

const TAU = Math.PI * 2;
export const GEARS = [{ x: -0.5, y: 0.34, r: 1, teeth: 16 }, { x: 0.78, y: -0.62, r: 0.625, teeth: 10 }];

// Trapezoid-tooth gear outline, closed. Also drives the 3D rings and the SVG.
export function gearOutline(r: number, teeth: number, depth: number): [number, number][] {
  const step = TAU / teeth;
  return Array.from({ length: teeth }, (_, i) => ([[0.06, -1], [0.18, 1], [0.44, 1], [0.56, -1]] as const).map(([f, up]) => {
    const a = (i + f) * step, rr = r + up * depth;
    return [Math.cos(a) * rr, Math.sin(a) * rr] as [number, number];
  })).flat();
}

const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const unit = (v: V3, k = 1): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l * k, v[1] / l * k, v[2] / l * k]; };
function onSphere(q: Rand, r: number): V3 {
  const z = q() * 2 - 1, a = q() * TAU, s = Math.sqrt(1 - z * z);
  return [Math.cos(a) * s * r, Math.sin(a) * s * r, z * r];
}

const cell = (q: Rand): P => {
  const u = q();
  if (u < 0.66) return [...onSphere(q, 1.62 + q() * 0.05), 0];
  if (u < 0.82) return [...onSphere(q, 0.62), 1];
  const k = Math.floor(q() * 6), a = k * 1.05 + 0.4, p = onSphere(q, 1); // organelles
  const x = p[0] * 0.24, y = p[1] * 0.11;
  return [Math.cos(a) * 1.08 + x * Math.cos(k) - y * Math.sin(k), Math.sin(a) * 1.08 + x * Math.sin(k) + y * Math.cos(k), Math.sin(k * 2.3) * 0.5 + p[2] * 0.11, 1];
};

const OUTLINES = GEARS.map((g) => gearOutline(g.r, g.teeth, 0.08));
const gears = (q: Rand): P => {
  const k = q() < 0.64 ? 0 : 1, g = GEARS[k], o = OUTLINES[k], z = (q() < 0.5 ? -1 : 1) * 0.16, u = q();
  let x: number, y: number, zz = z;
  if (u < 0.58) {
    const i = Math.floor(q() * o.length), t = q(), a = o[i], b = o[(i + 1) % o.length];
    x = a[0] + (b[0] - a[0]) * t; y = a[1] + (b[1] - a[1]) * t;
    if (q() < 0.3) zz = (q() * 2 - 1) * 0.16;
  } else if (u < 0.8) {
    const a = q() * TAU, r = g.r * (q() < 0.6 ? 0.76 : 0.24); x = Math.cos(a) * r; y = Math.sin(a) * r;
  } else {
    const a = Math.floor(q() * 6) * TAU / 6, r = g.r * (0.24 + q() * 0.52), w = (q() < 0.5 ? -1 : 1) * 0.05 * g.r;
    x = Math.cos(a) * r - Math.sin(a) * w; y = Math.sin(a) * r + Math.cos(a) * w;
  }
  return [g.x + x, g.y + y, zz, k];
};

// Candles: center y, half height, wick half height, rising?
const CANDLES = [[-0.95, 0.24, 0.42, 1], [-0.62, 0.3, 0.46, 1], [-0.7, 0.2, 0.42, 0], [-0.25, 0.36, 0.52, 1], [0.1, 0.26, 0.46, 1], [-0.02, 0.18, 0.4, 0], [0.5, 0.4, 0.58, 1], [0.95, 0.32, 0.5, 1]];
const market = (q: Rand): P => {
  if (q() < 0.12) return [-1.65 + q() * 3.3, -1.45, (q() - 0.5) * 0.5, 0];
  const i = Math.floor(q() * CANDLES.length), [cy, h, wick, up] = CANDLES[i], x = -1.45 + i * 0.415;
  if (q() < 0.16) return [x, cy + (q() * 2 - 1) * wick, 0, up];
  const f = Math.floor(q() * 3), s = q() < 0.5 ? -1 : 1, a = q() * 2 - 1, b = q() * 2 - 1, w = 0.13;
  return f === 0 ? [x + s * w, cy + a * h, b * w, up] : f === 1 ? [x + a * w, cy + b * h, s * w, up] : [x + a * w, cy + s * h, b * w, up];
};

// Airliner in its own axes (nose +x, up +y), then banked toward the viewer.
const aircraft = (q: Rand): P => {
  const u = q(), side = q() < 0.5 ? -1 : 1;
  let p: V3, tint = 0;
  if (u < 0.42) {
    const x = q() * 2 - 1, r = 0.17 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(x + 0.05), x > 0 ? 6 : 3))), a = q() * TAU;
    p = [x * 1.7, Math.cos(a) * r + (x < -0.5 ? (-0.5 - x) * 0.12 : 0), Math.sin(a) * r];
  } else if (u < 0.74) {
    const s = q(), chord = 0.62 - 0.44 * s; tint = 1;
    p = [0.42 - s * 0.85 - q() * chord, s * 0.12, side * (0.14 + s * 1.5)];
  } else if (u < 0.83) {
    const s = q(); tint = 1; p = [-1.28 - s * 0.32 - q() * (0.3 - 0.14 * s), 0.1, side * (0.05 + s * 0.55)];
  } else if (u < 0.92) {
    const s = q(); p = [-1.2 - s * 0.4 - q() * (0.4 - 0.18 * s), 0.14 + s * 0.58, 0];
  } else {
    const a = q() * TAU; p = [0.28 - q() * 0.36, -0.1 + Math.cos(a) * 0.085, side * 0.62 + Math.sin(a) * 0.085];
  }
  const [x, y, z] = p, c = Math.cos(0.95), s = Math.sin(0.95), y1 = y * c - z * s, z1 = y * s + z * c, d = Math.cos(0.42), e = Math.sin(0.42);
  return [x * d - y1 * e, x * e + y1 * d, z1, tint];
};

const PROFILE: [number, number][] = [[0.02, 0.1], [0.4, 0.2], [0.66, 0.5], [0.76, 0.95], [0.8, 1.4], [0.8, 1.4], [0.13, 0.06], [0.1, -0.35], [0.2, -0.6], [0.55, -0.72], [0.55, -1], [0.72, -1], [0.72, -1.3]];
const trophy = (q: Rand): P => {
  if (q() < 0.2) { // handles
    const s = q() < 0.5 ? -1 : 1, a = -1.75 + q() * 3.5, b = q() * TAU, r = 0.36 + Math.cos(b) * 0.05;
    return [s * (0.72 + Math.cos(a) * r), 0.92 + Math.sin(a) * r, Math.sin(b) * 0.05, 1];
  }
  let i = Math.floor(q() * (PROFILE.length - 1)); if (i === 4 || i === 5) i = 3;
  const t = q(), a = q() * TAU, r = PROFILE[i][0] + (PROFILE[i + 1][0] - PROFILE[i][0]) * t;
  return [Math.cos(a) * r, PROFILE[i][1] + (PROFILE[i + 1][1] - PROFILE[i][1]) * t, Math.sin(a) * r, i > 8 ? 1 : 0];
};

const heart = (q: Rand): P => {
  const t = q() * TAU, f = Math.asin(q() * 2 - 1), s = Math.cos(f) * 0.092;
  return [16 * Math.sin(t) ** 3 * s, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 2) * s, Math.sin(f) * 0.6, q() < 0.25 ? 1 : 0];
};

const aperture = (q: Rand): P => {
  if (q() < 0.45) { const a = q() * TAU; return [Math.cos(a) * 1.5, Math.sin(a) * 1.5, (q() - 0.5) * 0.35, 0]; }
  const k = Math.floor(q() * 7), a = k * TAU / 7, t = q(), b = a + 1.95; // blade edges
  return [Math.cos(a) * 0.55 * (1 - t) + Math.cos(b) * 1.5 * t, Math.sin(a) * 0.55 * (1 - t) + Math.sin(b) * 1.5 * t, 0, 1];
};

// Soccer ball: a truncated icosahedron pushed out to a sphere.
const G = (1 + Math.sqrt(5)) / 2;
const ICO: V3[] = [[-1, G, 0], [1, G, 0], [-1, -G, 0], [1, -G, 0], [0, -1, G], [0, 1, G], [0, -1, -G], [0, 1, -G], [G, 0, -1], [G, 0, 1], [-G, 0, -1], [-G, 0, 1]];
const NEAR = ICO.map((v, i) => ICO.flatMap((w, j) => (i !== j && Math.hypot(v[0] - w[0], v[1] - w[1], v[2] - w[2]) < 2.1 ? [j] : [])));
const soccer = (q: Rand): P => {
  const i = Math.floor(q() * 12), j = NEAR[i][Math.floor(q() * 5)], u = q();
  if (u < 0.3) return [...unit(lerp3(ICO[i], ICO[j], 1 / 3 + q() / 3), 1.5), 0];
  const shared = NEAR[i].filter((k) => NEAR[j].includes(k));
  const edge = lerp3(lerp3(ICO[i], ICO[j], 1 / 3), lerp3(ICO[i], ICO[shared[q() < 0.5 ? 0 : 1]], 1 / 3), q());
  return u < 0.6 ? [...unit(edge, 1.5), 0] : [...unit(lerp3(unit(ICO[i], 1.75), edge, Math.sqrt(q()) * 0.94), 1.5), 1];
};

const MAKERS: Record<ShapeName, (q: Rand) => P> = { cell, gears, market, aircraft, trophy, heart, aperture, "soccer ball": soccer };

export function shapePoints(name: ShapeName, n: number): Float32Array {
  let seed = 7;
  const q = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const out = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) out.set(MAKERS[name](q), i * 4);
  return out;
}
