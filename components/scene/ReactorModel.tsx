"use client";

import { forwardRef, useCallback, useState } from "react";
import * as THREE from "three";
import { useJarvisStore } from "@/lib/store";
import { RING_MESSAGES } from "@/components/chat/responses";
import { Ring, RINGS } from "@/components/reactor/ArcReactorRings";
import { Core } from "@/components/reactor/ArcReactorCore";
import { Particles, type Attract } from "@/components/reactor/ArcReactorParticles";
import { BurstParticles } from "@/components/reactor/ArcReactorBurst";
import { ReactorHaze } from "@/components/reactor/ReactorHaze";
import { CasingRing, TickMarks } from "@/components/reactor/ArcReactorSweep";
import { DataLabels } from "@/components/reactor/ArcReactorLabels";
import { usePalette } from "@/components/reactor/palette";
import { useMouseZone } from "@/lib/mouseZoneStore";

const PROJECT_RING_PINGS: Record<string, string> = {
  "jarvis": "01", "studysync": "02", "notion-planner": "03", "query": "04", "snip": "05",
};
const SIDEBAR_HIGHLIGHTS: Record<string, string> = {
  "projects": "projects", "skills": "skills",
  "jarvis": "projects", "studysync": "projects",
  "notion-planner": "projects", "query": "projects", "snip": "projects",
};

export interface ModelRefs {
  tilt: React.MutableRefObject<THREE.Group | null>;
  rings: React.MutableRefObject<(THREE.Group | null)[]>;
  particles: React.MutableRefObject<THREE.Group | null>;
  attract: React.MutableRefObject<Attract>;
}

export interface ReactorModelProps {
  refs: ModelRefs;
  navEnabled: boolean;   // ring hover/click only once the HUD is on
  labels: "none" | "splash" | "hud";
  spinUp: boolean;       // diving: white core burns red (white over red haze = pink)
  particleCount: number;
}

// The arc reactor itself. Placement, dive and power-on are applied from
// outside (ReactorRig) to the forwarded root group and the refs.
const ReactorModel = forwardRef<THREE.Group, ReactorModelProps>(function ReactorModel(
  { refs, navEnabled, labels, spinUp, particleCount }, root,
) {
  const [hovered, setHovered] = useState(false);
  const [hoveredRing, setHoveredRing] = useState<string | null>(null);
  const [burstTick, setBurstTick] = useState(0);
  const zone = useMouseZone();
  const palette = usePalette();
  const outerAccent = zone === "EXPERIENCE" ? palette.zone.experience : zone === "PROJECTS" ? palette.zone.projects : undefined;
  const { reactorMode: mode, setHighlightSection, queueMessage, setShowAbout, pingProject } = useJarvisStore();

  const onRingHover = useCallback((h: boolean, id: string) => setHoveredRing(h ? id : null), []);
  const onRingClick = useCallback((id: string) => {
    if (id === "github") window.open("https://github.com/saachi-surana", "_blank", "noopener,noreferrer");
    else if (id === "about") setShowAbout(true);
    const hl = SIDEBAR_HIGHLIGHTS[id];
    if (hl) setHighlightSection(hl);
    const pid = PROJECT_RING_PINGS[id];
    if (pid) pingProject(pid);
    const msg = RING_MESSAGES[id];
    if (msg) queueMessage(msg);
  }, [setHighlightSection, setShowAbout, pingProject, queueMessage]);

  return (
    <group ref={root}>
      <ReactorHaze mode={mode} />
      <group ref={refs.tilt}>
        <CasingRing />
        <TickMarks />
        {labels === "splash" && <DataLabels />}
        {RINGS.map((spec, i) => (
          <group key={spec.sectionId} ref={(g) => { refs.rings.current[i] = g; }}>
            <Ring {...spec} index={i} mode={mode}
              isHovered={navEnabled && hoveredRing === spec.sectionId}
              onHoverChange={onRingHover} onRingClick={onRingClick}
              zoneAccent={navEnabled && i === 0 ? outerAccent : undefined}
              disableNav={!navEnabled}
              diving={spinUp}
            />
          </group>
        ))}
        <Core hovered={hovered} onHover={setHovered} mode={mode}
          onCoreClick={() => setBurstTick((t) => t + 1)} spinningUp={spinUp} />
        <group ref={refs.particles}>
          <Particles count={particleCount} mode={mode} attract={refs.attract} colors={palette.dots} />
        </group>
        <BurstParticles burstTick={burstTick} mode={mode} />
      </group>
    </group>
  );
});

export type ReactorModelType = typeof ReactorModel;
export default ReactorModel;
