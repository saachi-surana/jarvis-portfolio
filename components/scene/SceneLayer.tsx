"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { scrollStore } from "@/lib/scrollProgress";
import { SceneBoundary, hasWebGL } from "./SceneBoundary";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), { ssr: false, loading: () => null });
const loadGears = () => import("@/components/arhan/scene/GearCanvas");
const GearCanvas = dynamic(loadGears, { ssr: false, loading: () => null });

// Fixed background layer: a static poster of the reactor paints first (no
// JS needed). Three.js loads once the boot overlay is done (it hides the
// splash until then) or on the first scroll/pointer/key input, whichever is
// first, and the live canvas fades in over the poster. Decorative only, so
// hidden from assistive tech. No WebGL: the poster stays, and also fills the
// HUD reactor box.
const showStill = () => { document.documentElement.dataset.no3d = "1"; };

export default function SceneLayer({ drawing }: { drawing?: ReactNode }) {
  const Canvas = drawing ? GearCanvas : SceneCanvas; // /arhan passes its own still

  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const poster = useRef<HTMLImageElement & HTMLDivElement>(null);

  // The poster only matches the splash framing. If someone scrolls into the HUD
  // before the live canvas is up, hide it rather than show it off-center.
  useEffect(() => {
    const sync = () => {
      if (poster.current) poster.current.style.visibility = scrollStore.getState().p >= 0.6 ? "hidden" : "";
    };
    sync();
    return scrollStore.subscribe(sync);
  }, []);

  // /arhan: fetch the 3D code during the boot text, so it is ready right after.
  const own = !!drawing;
  useEffect(() => { if (own && hasWebGL()) loadGears().catch(() => {}); }, [own]);

  useEffect(() => {
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      if (!hasWebGL()) { showStill(); return; }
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
      {drawing ? <div ref={poster} className="scene-poster scene-drawing">{drawing}</div> : (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        ref={poster}
        src="/reactor-poster.jpg"
        alt=""
        width={600}
        height={600}
        fetchPriority="high"
        className="scene-poster"
        style={{ opacity: ready ? 0 : 1 }}
      />)}
      {load && (
        <SceneBoundary onFail={() => { setReady(false); showStill(); }}>
          <div className="absolute inset-0" style={own ? { opacity: ready ? 1 : 0, transition: "opacity 0.6s ease" } : undefined}>
            <Canvas onReady={() => setReady(true)} />
          </div>
        </SceneBoundary>
      )}
    </div>
  );
}
