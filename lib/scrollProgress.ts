import { createStore } from "zustand/vanilla";

// Single source of truth for the splash → HUD transition. Everything visual is
// a pure function of these values, which are derived only from scroll position
// (written by components/transition/ScrollDriver.tsx). No triggers, no jumps.
export interface ScrollState {
  s: number;   // current scrollY (Lenis-smoothed on desktop)
  d: number;   // transition distance in px (height of the transition spacer)
  p: number;   // transition progress 0..1 = clamp(s / d)
  hud: number; // progress through the HUD after the transition, 0..1
  vel: number; // scroll velocity, px per frame (signed)
}

export const scrollStore = createStore<ScrollState>(() => ({ s: 0, d: 1, p: 0, hud: 0, vel: 0 }));

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

// Smooth scroll used by // HOME, Escape, // RESTART. Goes through Lenis when
// it is running so the two never fight.
type LenisLike = { scrollTo: (y: number | string, o?: object) => void };
export function scrollToY(y: number, smooth = true, duration = 1.4) {
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(y, { immediate: !smooth, duration });
  else window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
}

export function scrollToTop() {
  scrollToY(0);
}

// Jump to the end of the transition (HUD fully on).
export function scrollToHud(smooth = true, duration?: number) {
  scrollToY(scrollStore.getState().d, smooth, duration);
}
