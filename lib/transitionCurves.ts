// Pure curves for the splash → HUD transition. Input: progress p (0..1).
// The "pose" is consumed by the 3D rig and the HTML layers. Reversible by construction: same p, same pose.

export interface Pose {
  dive: number;       // 0 = reactor at splash framing, 1 = camera at the core
  hudPlace: number;   // 0 = splash framing, 1 = parked in the HUD slot (after the swap)
  swapped: boolean;   // true once the reactor lives in the HUD slot
  powerOn: number;    // reactor "power on" scale after the swap, 0..1
  spin: number;       // extra ring spin multiplier (0 = idle)
  flash: number;      // full-screen flash opacity 0..1 (hides the swap)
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

export function pose(p: number): Pose {
  const swapped = p >= SWAP;
  return {
    dive: easeIn(remap(p, 0.02, SWAP)),
    hudPlace: swapped ? 1 : 0,
    swapped,
    powerOn: easeOut(remap(p, SWAP, 0.92)),
    spin: swapped ? 3 * (1 - remap(p, SWAP, 0.95)) : 4 * easeIn(remap(p, 0.05, SWAP)),
    flash: Math.min(1, 1.15 * bump(p, 0.46, SWAP, 0.76)),
    card: easeInOut(remap(p, 0.08, 0.9)),
    hud: remap(p, 0.6, 0.98),
    bloom: 1 + 1.2 * bump(p, 0.2, SWAP, 0.8),
  };
}

// prefers-reduced-motion: no dive, spin or flash; the reactor simply moves to
// its HUD slot halfway through and the HUD fades in.
export function reducedPose(p: number): Pose {
  const b = pose(p);
  const swapped = p >= 0.5;
  return { ...b, dive: 0, swapped, hudPlace: swapped ? 1 : 0, powerOn: 1, spin: 0, flash: 0,
    bloom: 1, card: remap(p, 0.2, 0.8), hud: remap(p, 0.4, 0.9) };
}
