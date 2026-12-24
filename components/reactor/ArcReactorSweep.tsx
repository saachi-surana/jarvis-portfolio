"use client";

import { useMemo } from "react";
import * as THREE from "three";
import {
  CASING_RADIUS, CASING_SEG, CASING_GAP,
  TICK_COUNT, TICK_RADIUS,
} from "@/lib/constants";
import { usePalette } from "./palette";

// ─── Segmented outer casing (static) ─────────────────────────────────────────

export function CasingRing() {
  const { line } = usePalette();
  const segments = useMemo(() => {
    const items: THREE.Mesh[] = [];
    const segAngle = (Math.PI * 2) / CASING_SEG;
    for (let i = 0; i < CASING_SEG; i++) {
      const angle     = i * segAngle;
      const spanAngle = segAngle - CASING_GAP;
      const geo = new THREE.TorusGeometry(
        CASING_RADIUS, 0.055, 4, Math.max(2, Math.round(spanAngle * 32)), spanAngle,
      );
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#1a1a1a"),
        emissive: new THREE.Color(line),
        emissiveIntensity: 0.3,
        metalness: 0.8,
        roughness: 0.4,
        toneMapped: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.z = angle + spanAngle / 2;
      items.push(mesh);
    }
    return items;
  }, [line]);

  return (
    <group>
      {segments.map((mesh, i) => <primitive key={i} object={mesh} />)}
    </group>
  );
}

// ─── Tick marks ring ─────────────────────────────────────────────────────────

export function TickMarks() {
  const { line } = usePalette();
  const geo = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < TICK_COUNT; i++) {
      const angle   = (i / TICK_COUNT) * Math.PI * 2;
      const len     = i % 4 === 0 ? 0.14 : 0.07;
      const inner   = TICK_RADIUS;
      const outer   = TICK_RADIUS + len;
      positions.push(
        Math.cos(angle) * inner, Math.sin(angle) * inner, 0,
        Math.cos(angle) * outer, Math.sin(angle) * outer, 0,
      );
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return g;
  }, []);

  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={line} toneMapped={false} />
    </lineSegments>
  );
}
