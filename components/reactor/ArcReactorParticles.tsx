"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ReactorMode } from "@/lib/store";
import { MODE_SPEED_MULT } from "@/lib/constants";

// ─── Ambient particle field ───────────────────────────────────────────────────

// Cursor attraction (Chunk 5): `attract` holds the cursor in world space and a
// strength 0..1; particles within ATTRACT_R drift toward it.
export interface Attract { point: THREE.Vector3; strength: number }
const ATTRACT_R = 2.2;
const tmp = new THREE.Vector3();
// Lighter than the UI palette: single-pixel dots in dark red vanish on black.
const COLORS = ["#ff3350", "#c25ab4", "#c4142e"];

export function Particles({ count = 2000, mode, attract, colors = COLORS, scale }: { count?: number; colors?: string[]; scale?: { current: number }; mode: ReactorMode; attract?: React.MutableRefObject<Attract> }) {
  const ref = useRef<THREE.Points>(null!);

  const geo = useMemo(() => {
    const g   = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan   = new THREE.Color(colors[0]);
    const purple = new THREE.Color(colors[1]);
    const dim    = new THREE.Color(colors[2]);

    for (let i = 0; i < count; i++) {
      if (Math.random() < 0.45) {
        // Orbital band
        const r     = 2.6 + Math.random() * 1.8;
        const theta = Math.random() * Math.PI * 2;
        pos[i * 3]     = r * Math.cos(theta);
        pos[i * 3 + 1] = r * Math.sin(theta) * 0.3 + (Math.random() - 0.5) * 0.8;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
      } else {
        // Free drift sphere
        const r     = 3.0 + Math.random() * 2.8;
        const theta = Math.random() * Math.PI * 2;
        const phi   = Math.acos(2 * Math.random() - 1);
        pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pos[i * 3 + 2] = r * Math.cos(phi);
      }
      const t = Math.random();
      const c = t < 0.55 ? cyan : t < 0.80 ? purple : dim;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }

    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.userData.base = pos.slice();
    g.setAttribute("color",    new THREE.BufferAttribute(col, 3));
    return g;
  }, [count, colors]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.04 * MODE_SPEED_MULT[mode];
    ref.current.rotation.x = t * 0.015 * MODE_SPEED_MULT[mode];
    const mat = ref.current.material as THREE.PointsMaterial;
    const targetOpacity = mode === "stealth" ? 0.18 : mode === "overdrive" ? 1 : 0.9;
    mat.opacity += (targetOpacity - mat.opacity) * 3 * delta;
    mat.size = (0.022 + Math.sin(t * 1.2) * 0.003) * (scale?.current ?? 1);

    const a = attract?.current;
    const arr = geo.attributes.position.array as Float32Array;
    const base = geo.userData.base as Float32Array;
    if (!a || a.strength < 0.001) {
      if (geo.userData.dirty) { arr.set(base); geo.attributes.position.needsUpdate = true; geo.userData.dirty = false; }
      return;
    }
    tmp.copy(a.point);
    ref.current.worldToLocal(tmp);
    const k = 0.45 * a.strength;
    for (let i = 0; i < count; i++) {
      const bx = base[i * 3], by = base[i * 3 + 1], bz = base[i * 3 + 2];
      const dx = tmp.x - bx, dy = tmp.y - by, dz = tmp.z - bz;
      const d2 = dx * dx + dy * dy + dz * dz;
      const f = d2 < ATTRACT_R * ATTRACT_R ? k * (1 - Math.sqrt(d2) / ATTRACT_R) : 0;
      arr[i * 3] = bx + dx * f; arr[i * 3 + 1] = by + dy * f; arr[i * 3 + 2] = bz + dz * f;
    }
    geo.attributes.position.needsUpdate = true;
    geo.userData.dirty = true;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.015} vertexColors transparent opacity={0.65} sizeAttenuation depthWrite={false} />
    </points>
  );
}
