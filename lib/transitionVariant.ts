import { devSearchParam } from "./devParams";
import type { TransitionVariant } from "./transitionCurves";

// Production always uses the dive. In `next dev`, ?transition=rings or
// ?transition=charge switches to the alternate prototypes for comparison.
export function getTransitionVariant(): TransitionVariant {
  const v = devSearchParam("transition");
  return v === "rings" || v === "charge" ? v : "dive";
}
