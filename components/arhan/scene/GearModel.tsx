"use client";

import { forwardRef, useCallback, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ReactorModelProps } from "@/components/scene/ReactorModel";
import { DataLabels } from "@/components/reactor/ArcReactorLabels";
import { scrollStore } from "@/lib/scrollProgress";
import { pose } from "@/lib/transitionCurves";
import { useJarvisStore } from "@/lib/store";
import { MODE_SPEED_MULT } from "@/lib/constants";
import { Particles } from "@/components/reactor/ArcReactorParticles";
import Cloud from "./Cloud";
import Reactor from "./Reactor";
import { morphAt, SHAPES, type StageState } from "./stage";

const FIT = 3.37 / 3.1; // same footprint as the main site's reactor
const DIM = { online: 1, "red-alert": 1.35, stealth: 0.3, overdrive: 1.5 };
const DUST = ["#ff3350", "#8f7dff", "#c4142e"];
const scale = new THREE.Vector3();
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Arhan's reactor: meshing gears around a cell of molecules. ReactorRig places
// it, tilts it and dives into it exactly like the main site's reactor.
const GearModel = forwardRef<THREE.Group, ReactorModelProps>(function GearModel(
  { refs, navEnabled, labels, particleCount }, root,
) {
  const state = useRef<StageState | null>(null);
  const cloud = useRef<THREE.Group>(null!);
  const dust = useRef(1.8); // particle size: bold on the splash, fine in the HUD slot
  const [calm] = useState(reduced);
  const mode = useJarvisStore((s) => s.reactorMode);

  useFrame(({ clock }) => {
    const { p, hud } = scrollStore.getState();
    const ps = pose(p), morph = p < 1 ? 0 : morphAt(hud);
    cloud.current.getWorldScale(scale);
    dust.current = 0.35 + 1.45 * Math.min(1, scale.x) ** 1.5;
    state.current = {
      shapes: SHAPES, morph, away: Math.min(1, morph), dive: calm || ps.swapped ? 0 : ps.dive,
      size: scale.x, speed: MODE_SPEED_MULT[mode] * (calm ? 1 : 1 + ps.spin), dim: DIM[mode],
    };
    if (!calm) cloud.current.rotation.y = Math.min(1, morph) * 0.42 * Math.sin(clock.elapsedTime * 0.45);
  }, -1);

  const onGear = useCallback((section: string, line: string) => {
    const s = useJarvisStore.getState();
    s.setHighlightSection(section);
    s.queueMessage(line);
  }, []);

  return (
    <group ref={root}>
      <group ref={refs.tilt}>
        {labels === "splash" && <DataLabels />}
        <group scale={FIT}>
          <pointLight position={[0, 0, 2.5]} intensity={14} color="#7a5cff" />
          <pointLight position={[4, 3, 4]} intensity={26} color="#ff0a14" />
          <ambientLight intensity={0.55} />
          <Reactor state={state} reduced={calm} nav={navEnabled} onGear={onGear} />
          <group ref={cloud}><Cloud base={particleCount} reduced={calm} state={state} attract={refs.attract} /></group>
        </group>
        <group ref={refs.particles}><Particles count={Math.round(particleCount * 1.5)} scale={dust} mode={mode} colors={DUST} /></group>
      </group>
    </group>
  );
});

export default GearModel;
