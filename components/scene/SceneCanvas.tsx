"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollProgress";
import ReactorRig from "./ReactorRig";
import type { ReactorModelType } from "./ReactorModel";
import DemandDriver from "./DemandDriver";
import { sceneConfig } from "./sceneConfig";

const BLOOM = { intensity: 1.6, threshold: 1 };

// The ONE persistent canvas: fixed behind all HTML, aria-hidden. Pointer
// events come from document.body so rings stay clickable through the HUD's
// transparent reactor slot. Stops rendering once the HUD reactor slot is off
// screen (browsers also pause it in hidden tabs). Low-power devices (software
// GL, reduced motion) render on demand with a lighter effect chain.
interface Props { onReady: () => void; Model?: ReactorModelType; bloom?: typeof BLOOM; fixedDpr?: number }

export default function SceneCanvas({ onReady, Model, bloom = BLOOM, fixedDpr }: Props) {
  const bloomRef = useRef<{ intensity: number } | null>(null);
  const [active, setActive] = useState(true);
  const [cfg] = useState(sceneConfig);
  const caOffset = useRef(new THREE.Vector2(0.0008, 0.0008));
  // Adaptive quality: drop to DPR 1 if the frame rate declines, recover later.
  // The effect chain keeps its old size when that happens, so dots change size;
  // `fixedDpr` (/arhan) opts out with one steady, lower resolution.
  const fullDpr = () => Math.min(window.devicePixelRatio || 1, cfg.maxDpr, fixedDpr ?? cfg.maxDpr);
  const [dpr, setDpr] = useState<number>(fullDpr);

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

  const frameloop = !active ? "never" : cfg.lowPower ? "demand" : "always";

  return (
    <Canvas
      frameloop={frameloop}
      camera={{ position: [0, 0, 8.5], fov: 50 }}
      dpr={dpr}
      gl={{ antialias: !cfg.lowPower, powerPreference: "high-performance" }}
      eventSource={document.body}
      eventPrefix="client"
      onCreated={() => requestAnimationFrame(onReady)}
      style={{ position: "absolute", inset: 0, overflow: "clip", pointerEvents: "none" }}
    >
      {cfg.lowPower ? (
        <DemandDriver idleFps={cfg.reduced ? 0 : 4} />
      ) : fixedDpr ? null : (
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(fullDpr())} />
      )}
      <color attach="background" args={["#000000"]} />
      <ambientLight intensity={0.04} />
      <Suspense fallback={null}>
        <ReactorRig reduced={cfg.reduced} fx={!cfg.lowPower} caRef={caOffset}
          particleCount={cfg.particles}
          bloomRef={bloomRef} baseBloom={bloom.intensity} Model={Model} />
      </Suspense>
      {/* Selective bloom: only materials pushed above 1 (toneMapped={false}
          emissives: rings, core) glow. Short chain, no MSAA. */}
      {cfg.effects === "full" ? (
        <EffectComposer multisampling={0}>
          <Bloom ref={bloomRef as never} mipmapBlur intensity={bloom.intensity} luminanceThreshold={bloom.threshold} luminanceSmoothing={0.3} />
          <ChromaticAberration offset={caOffset.current} radialModulation={false} modulationOffset={0} />
          <Vignette eskil={false} offset={0.15} darkness={0.85} />
        </EffectComposer>
      ) : (
        <EffectComposer multisampling={0}>
          <Bloom ref={bloomRef as never} mipmapBlur intensity={bloom.intensity} luminanceThreshold={bloom.threshold} luminanceSmoothing={0.3} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
