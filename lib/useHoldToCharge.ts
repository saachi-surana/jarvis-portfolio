"use client";

import { useEffect } from "react";
import { scrollStore } from "./scrollProgress";
import { getTransitionVariant } from "./transitionVariant";

// "Charge" prototype only (?transition=charge in dev): pressing and holding on
// the splash scrolls the page forward, which charges the reactor. Releasing
// just stops; scrolling still works either way, so nothing can get stuck and
// the state stays a pure function of scroll position.
export function useHoldToCharge() {
  useEffect(() => {
    if (getTransitionVariant() !== "charge") return;
    let raf = 0;
    let held = false;
    const tick = () => {
      if (!held || scrollStore.getState().p >= 1) return;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o: object) => void; targetScroll: number } }).__lenis;
      const y = (lenis ? lenis.targetScroll : window.scrollY) + 9;
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
      raf = requestAnimationFrame(tick);
    };
    const down = (e: PointerEvent) => {
      if (scrollStore.getState().p >= 0.6) return;
      if ((e.target as HTMLElement)?.closest?.("a, button, input, textarea")) return;
      held = true;
      raf = requestAnimationFrame(tick);
    };
    const up = () => { held = false; cancelAnimationFrame(raf); };
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("blur", up);
    return () => {
      up();
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("blur", up);
    };
  }, []);
}
