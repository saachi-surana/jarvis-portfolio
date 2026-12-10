"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollProgress";
import { getTransitionVariant } from "@/lib/transitionVariant";
import ReactorRig from "./ReactorRig";

const BASE_BLOOM = 2.6;

// The ONE persistent canvas: fixed behind all HTML, aria-hidden. Pointer
// events come from document.body so rings stay clickable through the HUD's
// transparent reactor slot. Stops rendering once the HUD reactor slot is off
// screen (and the browser pauses it in hidden tabs).
export default function SceneCanvas({ onReady }: { onReady: () => void }) {
  const bloomRef = useRef<{ intensity: number } | null>(null);
  const [active, setActive] = useState(true);
  const [cfg] = useState(() => {
    const phone = window.matchMedia("(max-width: 639px)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    return {
      variant: getTransitionVariant(),
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      particles: phone ? 1200 : 2400,
      dpr: (coarse ? [1, 1.5] : [1, 2]) as [number, number],
    };
  });
  const caOffset = useRef(new THREE.Vector2(0.0008, 0.0008));

  useEffect(() => {
    let slotVisible = true;
    const slot = document.querySelector("[data-reactor-slot]");
    const update = () => setActive(scrollStore.getState().p < 1 || slotVisible);
    const io = slot
      ? new IntersectionObserver(([e]) => { slotVisible = e.isIntersecting; update(); })
      : null;
    if (slot && io) io.observe(slot);
    const unsub = scrollStore.subscribe(update);
    return () => { io?.disconnect(); unsub(); };
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 8.5], fov: 50 }}
      dpr={cfg.dpr}
      gl={{ antialias: !cfg.reduced, powerPreference: "high-performance" }}
      eventSource={document.body}
      eventPrefix="client"
      onCreated={() => requestAnimationFrame(onReady)}
      style={{ position: "absolute", inset: 0, overflow: "clip", pointerEvents: "none" }}
    >
      <color attach="background" args={["#000000"]} />
      <ambientLight intensity={0.04} />
      <Suspense fallback={null}>
        <ReactorRig variant={cfg.variant} reduced={cfg.reduced} particleCount={cfg.particles}
          bloomRef={bloomRef} baseBloom={BASE_BLOOM} />
      </Suspense>
      <EffectComposer>
        <Bloom ref={bloomRef as never} intensity={BASE_BLOOM} luminanceThreshold={0.1} luminanceSmoothing={0.85} />
        <ChromaticAberration offset={caOffset.current} radialModulation={false} modulationOffset={0} />
        <Vignette eskil={false} offset={0.15} darkness={0.85} />
      </EffectComposer>
    </Canvas>
  );
}
