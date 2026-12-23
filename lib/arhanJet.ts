// The jet in Arhan's particle cloud: a twin-engine swept-wing plane drawn
// mostly as crisp edges so it still reads at the HUD's small size.
type P = [number, number, number, number];
type V3 = [number, number, number];
type Rand = () => number;
const TAU = Math.PI * 2;

export const JET_HEADING = 0.5;  // nose up and to the right; the shader's exhaust uses it too
const BANK = 1.0, LIFT = 0.22;   // tipped to show the top; raised clear of the OPERATOR label
export const EXHAUST = 2;        // tint value that marks exhaust points for the shader

// Half outlines seen from above: x toward the nose, z out along the wing.
const WING: [number, number][] = [[0.78, 0.15], [0.42, 0.3], [-0.5, 1.22], [-0.78, 1.22], [-0.66, 0.26]];
const TAIL: [number, number][] = [[-0.92, 0.26], [-1.32, 0.74], [-1.56, 0.74], [-1.42, 0.24]];
// Fuselage: x, half width, half height.
const BODY = [[1.72, 0.01, 0.01], [1.35, 0.08, 0.07], [0.95, 0.13, 0.12], [0.45, 0.2, 0.14], [-0.3, 0.25, 0.14], [-1.0, 0.25, 0.12], [-1.5, 0.2, 0.09]];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function body(x: number): [number, number] {
  let i = 0;
  while (i < BODY.length - 2 && BODY[i + 1][0] > x) i++;
  const [x0, w0, h0] = BODY[i], [x1, w1, h1] = BODY[i + 1], t = (x - x0) / (x1 - x0);
  return [mix(w0, w1, t), mix(h0, h1, t)];
}

// A point on an outline, weighted by edge length; `inset` shrinks it for panel lines.
function along(q: Rand, pts: [number, number][], inset = 0): [number, number] {
  const len = pts.map((a, i) => { const b = pts[(i + 1) % pts.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); });
  let u = q() * len.reduce((s, l) => s + l, 0), i = 0;
  while (i < pts.length - 1 && u > len[i]) u -= len[i++];
  const a = pts[i], b = pts[(i + 1) % pts.length], t = u / len[i];
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cz = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  return [mix(mix(a[0], b[0], t), cx, inset), mix(mix(a[1], b[1], t), cz, inset)];
}

function own(q: Rand): [V3, number] {
  const u = q(), side = q() < 0.5 ? -1 : 1;
  if (u < 0.3) { const [x, z] = along(q, WING); return [[x, 0, side * z], 1]; }
  if (u < 0.37) { const [x, z] = along(q, WING, 0.34); return [[x, 0, side * z], 0]; }
  if (u < 0.46) { const [x, z] = along(q, TAIL); return [[x, 0, side * z], 1]; }
  if (u < 0.54) { // twin fins, leaning out
    const [x, h] = along(q, [[-0.72, 0], [-1.12, 0.5], [-1.4, 0.5], [-1.34, 0]]);
    return [[x, 0.1 + h, side * (0.2 + h * 0.4)], 1];
  }
  if (u < 0.66) { const x = mix(1.72, -1.5, q()), [w] = body(x); return [[x, 0, side * w], 0]; } // body edge
  if (u < 0.78) { // hull ribs
    const x = 1.4 - Math.floor(q() * 12) * 0.25, [w, h] = body(x), a = q() * TAU;
    return [[x, Math.sin(a) * h, Math.cos(a) * w], 0];
  }
  if (u < 0.85) { // canopy
    const a = q() * TAU, c = q();
    return [[0.92 + Math.cos(a) * 0.27 * c, 0.1 + 0.11 * Math.sqrt(1 - c * c), Math.sin(a) * 0.08 * c], 1];
  }
  const a = q() * TAU, r = u < 0.89 ? 0.085 : 0.06 * Math.sqrt(q()); // nozzles, then exhaust
  return [[-1.52, Math.sin(a) * r, side * 0.11 + Math.cos(a) * r], u < 0.89 ? 1 : EXHAUST];
}

export function jet(q: Rand): P {
  const [[x, y, z], tint] = own(q);
  const c = Math.cos(BANK), s = Math.sin(BANK), y1 = y * c - z * s, z1 = y * s + z * c;
  const d = Math.cos(JET_HEADING), e = Math.sin(JET_HEADING);
  return [x * d - y1 * e, x * e + y1 * d + LIFT, z1, tint];
}
