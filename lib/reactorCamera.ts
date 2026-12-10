import { CASING_RADIUS } from "./constants";

// One full-screen canvas, one camera (fov 50, vertical) at SCENE_Z. The
// reactor is placed on screen by a pixel box {cx, cy, r} (center + outer
// radius); placementToWorld converts that into a group position/scale.
export const SCENE_Z = 8.5;
export const HUD_Z = 7.2; // old HUD canvas distance; keeps the HUD reactor's size
export const OUTER_RADIUS = CASING_RADIUS + 0.12; // casing ring + its tube
export const TAN_HALF_FOV = Math.tan((25 * Math.PI) / 180);

export interface ScreenBox { cx: number; cy: number; r: number }
export interface CardBox { right: number; bottom: number }

const PHONE_MAX_W = 640;
const PHONE_FILL = 0.42; // phones: reactor radius as a fraction of screen width
const CARD_GAP = 48;     // min clearance between the OPERATOR_ID card and the reactor
const DESKTOP_R = OUTER_RADIUS / (2 * SCENE_Z * TAN_HALF_FOV); // radius / viewport height at 1440

// Splash framing. Phones: centered, 84% of the width. ≥640px: the larger of
// (A) centered beside the card, or (B) centered in the space below the card
// (tall tablets). 1440×900 keeps the original size (A, unclamped).
export function splashLayout(w: number, h: number, card: CardBox = { right: 214, bottom: 246 }): ScreenBox {
  if (w < PHONE_MAX_W) return { cx: w / 2, cy: h / 2, r: Math.min(PHONE_FILL * w, DESKTOP_R * h) };
  const rA = Math.min(DESKTOP_R * h, w / 2 - card.right - CARD_GAP);
  const top = card.bottom + CARD_GAP;
  const rB = Math.min((h - top - 24) / 2, PHONE_FILL * w, DESKTOP_R * h);
  if (rA >= rB) return { cx: w / 2, cy: h / 2, r: Math.max(rA, 60) };
  return { cx: w / 2, cy: top + rB, r: rB };
}

// The HUD reactor slot keeps the size the old slot-sized canvas gave it.
export function hudLayout(rect: { left: number; top: number; width: number; height: number }): ScreenBox {
  const r = Math.min((OUTER_RADIUS * rect.height) / (2 * HUD_Z * TAN_HALF_FOV), rect.width * 0.48);
  return { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2, r };
}

export function placementToWorld(box: ScreenBox, w: number, h: number, z = SCENE_Z) {
  const worldPerPx = (2 * z * TAN_HALF_FOV) / h;
  return {
    x: (box.cx - w / 2) * worldPerPx,
    y: -(box.cy - h / 2) * worldPerPx,
    scale: (box.r * worldPerPx) / OUTER_RADIUS,
  };
}
