"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ReactorMode } from "@/lib/store";
import { BURST_COUNT } from "@/lib/constants";
import { usePalette } from "./palette";

// ─── Burst particles (core click) ────────────────────────────────────────────

export function BurstParticles({ burstTick, mode }: { burstTick: number; mode: ReactorMode }) {
  const palette  = usePalette();
  const ref      = useRef<THREE.Points>(null!);
  const vels     = useRef(new Float32Array(BURST_COUNT * 3));
  const active   = useRef(false);
  const elapsed  = useRef(0);
  const prevTick = useRef(0);

  const { geo, basePos } = useMemo(() => {
    const arr = new Float32Array(BURST_COUNT * 3);
    for (let i = 0; i < BURST_COUNT; i++) {
      const r = 1.0 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(arr), 3));
    return { geo: g, basePos: arr };
  }, []);

  useFrame((_, delta) => {
    if (burstTick !== prevTick.current) {
      prevTick.current = burstTick;
      for (let i = 0; i < BURST_COUNT; i++) {
        const mag = 2.5 + Math.random() * 1.5;
        const dir = new THREE.Vector3(
          (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2,
        ).normalize().multiplyScalar(mag);
        vels.current[i * 3] = dir.x; vels.current[i * 3 + 1] = dir.y; vels.current[i * 3 + 2] = dir.z;
      }
      active.current = true; elapsed.current = 0;
    }
    if (!active.current) return;
    elapsed.current += delta;
    const progress = Math.min(elapsed.current / 0.8, 1);
    const burst    = Math.sin(progress * Math.PI);
    const posArr   = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < BURST_COUNT; i++) {
      posArr[i * 3]     = basePos[i * 3]     + vels.current[i * 3]     * burst;
      posArr[i * 3 + 1] = basePos[i * 3 + 1] + vels.current[i * 3 + 1] * burst;
      posArr[i * 3 + 2] = basePos[i * 3 + 2] + vels.current[i * 3 + 2] * burst;
    }
    geo.attributes.position.needsUpdate = true;
    if (progress >= 1) active.current = false;
  });

  const burstColor = mode === "online" ? palette.line : palette.mode.burst[mode];

  return (
    <points geometry={geo} ref={ref}>
      <pointsMaterial size={0.025} color={burstColor} transparent opacity={0.9} sizeAttenuation depthWrite={false} />
    </points>
  );
}
