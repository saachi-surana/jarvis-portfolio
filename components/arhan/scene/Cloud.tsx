"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { shapePoints, type ShapeName } from "@/lib/arhanShapes";
import type { Attract } from "@/components/reactor/ArcReactorParticles";
import { CLOUD_FRAG, CLOUD_VERT } from "./cloudShader";
import { KINDS, type StageState } from "./stage";

const COUNT_MULT = 2.6;

interface Props { base: number; reduced: boolean; state: { current: StageState | null }; attract: { current: Attract } }

export default function Cloud({ base, reduced, state, attract }: Props) {
  const count = Math.round(base * COUNT_MULT);
  const dpr = useThree((s) => s.viewport.dpr);
  const cache = useRef(new Map<ShapeName, THREE.BufferAttribute>());
  const pair = useRef("");
  const pointer = useRef({ x: 0, y: 0, burst: 9 });

  const { geo, mat } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const seeds = new Float32Array(count * 4).map(() => Math.random());
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
    const v = (value: unknown) => ({ value });
    const m = new THREE.ShaderMaterial({
      vertexShader: CLOUD_VERT, fragmentShader: CLOUD_FRAG,
      uniforms: { uMix: v(0), uTime: v(3), uKindFrom: v(0), uKindTo: v(0), uSize: v(60), uBurst: v(9), uSwell: v(1), uAlpha: v(0),
        uPointer: v(new THREE.Vector3()), uBurstAt: v(new THREE.Vector3()) },
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false,
    });
    return { geo: g, mat: m };
  }, [count]);
  useEffect(() => () => { geo.dispose(); mat.dispose(); }, [geo, mat]);

  useEffect(() => {
    if (reduced) return;
    const p = pointer.current;
    const at = (e: PointerEvent) => { p.x = (e.clientX / window.innerWidth) * 2 - 1; p.y = 1 - (e.clientY / window.innerHeight) * 2; };
    const down = (e: PointerEvent) => { at(e); p.burst = 0; };
    window.addEventListener("pointerdown", down, { passive: true });
    return () => { window.removeEventListener("pointerdown", down); };
  }, [reduced]);

  useFrame(({ viewport }, dt) => {
    const s = state.current;
    if (!s) return;
    const u = mat.uniforms, p = pointer.current, last = s.shapes.length - 1;
    const i = Math.min(Math.floor(s.morph), Math.max(0, last - 1));
    const from = s.shapes[i], to = s.shapes[Math.min(i + 1, last)];
    if (pair.current !== from + to) {
      pair.current = from + to;
      const get = (n: ShapeName) => {
        if (!cache.current.has(n)) cache.current.set(n, new THREE.BufferAttribute(shapePoints(n, count), 4));
        return cache.current.get(n)!;
      };
      geo.setAttribute("aFrom", get(from)); geo.setAttribute("aTo", get(to));
      u.uKindFrom.value = KINDS.indexOf(from); u.uKindTo.value = KINDS.indexOf(to);
    }
    u.uMix.value = reduced ? Math.round(s.morph - i) : s.morph - i;
    const alpha = (viewport.width < 5 ? 0.5 : 0.42) * s.dim;
    if (!u.uAlpha.value) u.uAlpha.value = alpha; // complete from the first frame
    u.uAlpha.value += (alpha - u.uAlpha.value) * (reduced ? 1 : Math.min(1, dt * 1.5));
    u.uSize.value = (viewport.width < 5 ? 30 : 26) * dpr * Math.pow(s.size, 0.1);
    u.uSwell.value = Math.min(1, s.size);
    if (reduced) return;
    u.uTime.value += Math.min(dt, 0.1) * Math.min(s.speed, 2.6);
    p.burst = Math.min(9, p.burst + dt / 1.3);
    if (p.burst < 0.1 && p.burst > 0) u.uBurstAt.value.set(p.x * viewport.width / 2, p.y * viewport.height / 2, 0);
    u.uBurst.value = p.burst;
    // Where the cursor is, for the glow (ReactorRig tracks it).
    const { point, strength } = attract.current;
    (u.uPointer.value as THREE.Vector3).set(point.x, point.y, strength);
  });

  return <points geometry={geo} material={mat} frustumCulled={false} raycast={() => null} />;
}
