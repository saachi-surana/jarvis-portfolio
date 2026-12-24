"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollProgress";
import { pose, reducedPose } from "@/lib/transitionCurves";
import { splashLayout, hudLayout, placementToWorld, SCENE_Z, type ScreenBox } from "@/lib/reactorCamera";
import { RINGS } from "@/components/reactor/ArcReactorRings";
import { usePalette } from "@/components/reactor/palette";
import { useMouseZone } from "@/lib/mouseZoneStore";
import ReactorModel, { type ModelRefs, type ReactorModelType } from "./ReactorModel";

interface Props {
  reduced: boolean;
  fx: boolean; // Chunk 5 extras (cursor particles, scroll-velocity response); off in low-power
  caRef: React.MutableRefObject<THREE.Vector2>;
  particleCount: number;
  bloomRef: React.MutableRefObject<{ intensity: number } | null>;
  baseBloom: number;
  Model?: ReactorModelType; // /arhan swaps in its gear reactor
}

type Labels = "none" | "splash" | "hud";

// Applies the transition pose every frame: where the reactor sits (splash
// framing or the HUD slot), the camera dive, ring spin, bloom, and cursor tilt. Reads scroll progress only.
const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();

export default function ReactorRig({ reduced, fx, caRef, particleCount, bloomRef, baseBloom, Model = ReactorModel }: Props) {
  const root = useRef<THREE.Group>(null);
  const refs: ModelRefs = {
    tilt: useRef(null), rings: useRef([]), particles: useRef(null),
    attract: useRef({ point: new THREE.Vector3(), strength: 0 }),
  };
  const pointer = useRef({ x: 0, y: 0, t: -1e9 }); // client px + last move time
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const mouse = useRef({ x: 0, y: 0 });
  const box = useRef<ScreenBox>({ cx: 0, cy: 0, r: 1 });
  const cardRest = useRef<DOMRect | null>(null); // card rect before it starts flying
  const palette = usePalette();
  const spread = Model === ReactorModel ? palette.bloom : 1;
  const zone = useMouseZone();
  const [nav, setNav] = useState(false);
  const [labels, setLabels] = useState<Labels>("splash");
  const [spinUp, setSpinUp] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.current = { x: e.clientX, y: e.clientY, t: performance.now() };
      const b = box.current;
      const span = Math.max(b.r * 2.2, 200);
      mouse.current.x = Math.max(-1, Math.min(1, (e.clientX - b.cx) / span));
      mouse.current.y = Math.max(-1, Math.min(1, -(e.clientY - b.cy) / span));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, dt) => {
    const g = root.current;
    if (!g) return;
    const delta = Math.min(dt, 0.05);
    const { p, hud, vel } = scrollStore.getState();
    const speed = fx ? Math.min(1, Math.abs(vel) / 40) : 0; // scroll velocity 0..1
    const ps = reduced ? reducedPose(p) : pose(p);
    const w = size.width;
    const h = size.height;

    if (!ps.swapped) {
      if (ps.card === 0 || !cardRest.current) {
        const r = document.querySelector("[data-splash-card]")?.getBoundingClientRect();
        if (r && r.width > 0 && ps.card === 0) cardRest.current = r;
      }
      const card = cardRest.current;
      box.current = splashLayout(w, h, card && w >= 640 ? card : undefined);
      const pl = placementToWorld(box.current, w, h);
      g.position.set(pl.x, pl.y, 0);
      g.scale.setScalar(pl.scale);
      const zEnd = 0.45 * pl.scale;
      camera.position.set(pl.x * ps.dive, pl.y * ps.dive, SCENE_Z + (zEnd - SCENE_Z) * ps.dive);
    } else {
      const slot = document.querySelector("[data-reactor-slot]")?.getBoundingClientRect();
      if (slot) box.current = hudLayout(slot);
      const pl = placementToWorld(box.current, w, h);
      g.position.set(pl.x, pl.y, 0);
      g.scale.setScalar(pl.scale * (0.35 + 0.65 * ps.powerOn));
      camera.position.set(0, 0, SCENE_Z);
    }

    refs.rings.current.forEach((r, i) => {
      if (!r) return;
      r.rotation.z += RINGS[i].speed * (ps.spin + speed * 2.5) * delta * 3;
    });
    const part = refs.particles.current;
    if (part) part.rotation.z = hud * 0.8; // slow drift as the HUD scrolls by

    const t = refs.tilt.current;
    if (t && !reduced) {
      const m = zone !== "IDLE" ? 0.42 : 0.28;
      t.rotation.x += (-mouse.current.y * m - t.rotation.x) * 3 * delta;
      t.rotation.y += (mouse.current.x * m - t.rotation.y) * 3 * delta;
    }
    if (bloomRef.current) bloomRef.current.intensity = baseBloom * spread * ps.bloom * (1 + 0.5 * speed);
    caRef.current.setScalar(0.0008 + 0.0022 * speed);

    // Particles drift toward the cursor while it moves (fades out after ~1.5s idle).
    const at = refs.attract.current;
    const live = fx && performance.now() - pointer.current.t < 1500;
    at.strength += ((live ? 1 : 0) - at.strength) * Math.min(1, 4 * delta);
    if (at.strength > 0.001) {
      ndc.set((pointer.current.x / w) * 2 - 1, -(pointer.current.y / h) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      ray.ray.intersectPlane(plane, at.point);
    }

    const wantNav = p >= 0.98;
    if (wantNav !== nav) setNav(wantNav);
    const wantLabels: Labels = p < 0.03 ? "splash" : p > 0.97 ? "hud" : "none";
    if (wantLabels !== labels) setLabels(wantLabels);
    const wantSpin = !reduced && ps.dive > 0.06 && !ps.swapped;
    if (wantSpin !== spinUp) setSpinUp(wantSpin);
  });

  return (
    <Model ref={root} refs={refs} navEnabled={nav} labels={labels}
      spinUp={spinUp} particleCount={particleCount} />
  );
}
