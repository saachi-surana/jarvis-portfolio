import type { ShapeName } from "@/lib/arhanShapes";
import { easeInOut, remap } from "@/lib/transitionCurves";

// The molecules start as a cell and re-form as the HUD scrolls. A pure function
// of scroll position, so scrolling up reverses it.
export const KINDS: ShapeName[] = ["cell", "gears", "market", "aircraft", "trophy", "heart", "aperture", "soccer ball"];
export const SHAPES = KINDS.filter((k) => k !== "aperture");

export interface StageState { shapes: ShapeName[]; morph: number; away: number; dive: number; size: number; speed: number; dim: number }

// hud 0..1 → 0..(shapes - 1): each shape holds, then dissolves into the next.
export function morphAt(hud: number): number {
  const t = hud * (SHAPES.length - 0.55), i = Math.min(Math.floor(t), SHAPES.length - 1);
  return i >= SHAPES.length - 1 ? SHAPES.length - 1 : i + easeInOut(remap(t - i, 0.5, 1));
}
