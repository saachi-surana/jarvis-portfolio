"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false, loading: () => null });

// Fixed background layer: a static poster of the reactor paints first (no
// JS needed). Three.js loads once the boot overlay is done (it hides the
// splash until then) or on the first scroll/pointer/key input, whichever is
// first, and the live canvas fades in over the poster. Decorative only, so
// hidden from assistive tech.
export default function SceneLayer() {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      if (w.requestIdleCallback) w.requestIdleCallback(() => setLoad(true), { timeout: 600 });
      else setTimeout(() => setLoad(true), 100);
    };
    const events = ["jarvis:booted", "wheel", "touchstart", "pointerdown", "keydown", "scroll"];
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    if (document.documentElement.dataset.booted === "1" || window.scrollY > 0) go();
    return () => events.forEach((e) => window.removeEventListener(e, go));
  }, []);

  return (
    <div aria-hidden className="scene-layer fixed inset-x-0 top-0 z-0 isolate bg-black pointer-events-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/reactor-poster.jpg"
        alt=""
        width={600}
        height={600}
        fetchPriority="high"
        className="scene-poster"
        style={{ opacity: ready ? 0 : 1 }}
      />
      {load && <SceneCanvas onReady={() => setReady(true)} />}
    </div>
  );
}
