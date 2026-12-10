// Pure curves for the splash → HUD transition. Input: progress p (0..1).
// Each variant returns the same "pose", consumed by the 3D rig and the HTML
// layers. Reversible by construction: same p, same pose.

export type TransitionVariant = "dive" | "rings" | "charge";

export interface Pose {
  dive: number;       // 0 = reactor at splash framing, 1 = camera at the core
  hudPlace: number;   // 0 = splash framing, 1 = parked in the HUD slot (after the swap)
  swapped: boolean;   // true once the reactor lives in the HUD slot
  powerOn: number;    // reactor "power on" scale after the swap, 0..1
  spin: number;       // extra ring spin multiplier (0 = idle)
  ringSpread: number; // rings variant: rings expand outward / flatten, 0..1
  pull: number;       // charge variant: particles pulled inward, 0..1
  burst: number;      // charge variant: outward burst, 0..1
  flash: number;      // full-screen flash opacity 0..1 (hides the swap)
  splashUi: number;   // splash HTML opacity (scroll cue, labels)
  card: number;       // operator card flight 0..1
  hud: number;        // HUD panels on, 0..1
  bloom: number;      // bloom multiplier
}

export const remap = (v: number, a: number, b: number) => (v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a));
export const easeIn = (t: number) => t * t * t;
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const bump = (v: number, a: number, peak: number, b: number) =>
  v <= a || v >= b ? 0 : v < peak ? (v - a) / (peak - a) : (b - v) / (b - peak);

const SWAP = 0.6; // progress where the reactor moves from the splash to the HUD slot

function base(p: number): Pose {
  const swapped = p >= SWAP;
  return {
    dive: easeIn(remap(p, 0.02, SWAP)),
    hudPlace: swapped ? 1 : 0,
    swapped,
    powerOn: easeOut(remap(p, SWAP, 0.92)),
    spin: swapped ? 3 * (1 - remap(p, SWAP, 0.95)) : 4 * easeIn(remap(p, 0.05, SWAP)),
    ringSpread: 0,
    pull: 0,
    burst: 0,
    flash: Math.min(1, 1.15 * bump(p, 0.46, SWAP, 0.76)),
    splashUi: 1 - remap(p, 0, 0.12),
    card: easeInOut(remap(p, 0.08, 0.9)),
    hud: remap(p, 0.62, 0.98),
    bloom: 1 + 1.2 * bump(p, 0.2, SWAP, 0.8),
  };
}

// "Rings become the HUD": rings flatten and expand outward past the screen
// edges while the panels draw in; no dive into the core.
function rings(p: number): Pose {
  const b = base(p);
  const spread = easeInOut(remap(p, 0.05, SWAP));
  return { ...b, dive: 0.15 * spread, ringSpread: p < SWAP ? spread : 0, spin: 1.5 * spread,
    flash: 0.6 * bump(p, 0.5, SWAP, 0.7), hud: remap(p, 0.4, 0.95), bloom: 1 - 0.6 * (p < SWAP ? spread : 0) };
}

// "Charge": scrolling charges the reactor (spin up, particles pulled in),
// then it bursts into the HUD.
function charge(p: number): Pose {
  const b = base(p);
  const c = remap(p, 0.02, 0.5);
  return { ...b, dive: 0.12 * easeIn(c), pull: p < SWAP ? easeIn(c) : 0, spin: p < SWAP ? 8 * easeIn(c) : b.spin,
    burst: bump(p, 0.48, 0.56, SWAP + 0.001), bloom: 1 + 1.8 * bump(p, 0.1, 0.55, 0.75) };
}

export function pose(variant: TransitionVariant, p: number): Pose {
  return variant === "rings" ? rings(p) : variant === "charge" ? charge(p) : base(p);
}

// prefers-reduced-motion: no dive, spin or flash; the reactor simply moves to
// its HUD slot halfway through and the HUD fades in.
export function reducedPose(p: number): Pose {
  const b = base(p);
  const swapped = p >= 0.5;
  return { ...b, dive: 0, swapped, hudPlace: swapped ? 1 : 0, powerOn: 1, spin: 0, flash: 0,
    bloom: 1, card: remap(p, 0.2, 0.8), hud: remap(p, 0.4, 0.9) };
}
