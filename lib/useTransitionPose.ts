"use client";

import { useEffect, useRef } from "react";
import { scrollStore, type ScrollState } from "./scrollProgress";
import { pose, reducedPose, type Pose } from "./transitionCurves";
import { getTransitionVariant } from "./transitionVariant";

// Calls `apply` with the current pose whenever scroll progress changes. Use it
// to write styles straight to DOM nodes (no React re-render per frame).
export function useTransitionPose(apply: (ps: Pose, st: ScrollState) => void) {
  const fn = useRef(apply);
  fn.current = apply;
  useEffect(() => {
    const variant = getTransitionVariant();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = -1;
    const run = (st: ScrollState) => {
      if (st.p === last && st.p >= 1) return;
      last = st.p;
      fn.current(reduced ? reducedPose(st.p) : pose(variant, st.p), st);
    };
    run(scrollStore.getState());
    const unsub = scrollStore.subscribe(run);
    const onResize = () => { last = -1; run(scrollStore.getState()); };
    window.addEventListener("resize", onResize);
    return () => { unsub(); window.removeEventListener("resize", onResize); };
  }, []);
}
