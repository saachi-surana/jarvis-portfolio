"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import GearRing from "./GearRing";
import Pinion from "./Pinion";
import { SHAPES, type StageState } from "./stage";

const RED: [number, number, number] = [1.25, 0.012, 0.03], INDIGO: [number, number, number] = [0.75, 0.55, 2.6];
const TAU = Math.PI * 2;
// Pinions mesh with the ring gear: 60 teeth at r=2.2, 12 teeth at r=0.44.
const PINIONS = [0.62, 2.55, 4.4];
const GEARS = [
  { id: "projects", label: "// BUILDS", line: "Builds on display. Type any build name for a briefing." },
  { id: "activities", label: "// ACTIVITIES", line: "Leadership and activities loaded. Type 'activities' for the full list." },
  { id: "awards", label: "// AWARDS", line: "Awards on file. Type 'awards' for the full list." },
];
const ORBITS = [
  { r: 1.86, tube: 0.012, tilt: [1.15, 0.2], speed: 0.35, c: RED }, { r: 1.72, tube: 0.016, tilt: [0.5, 1.0], speed: -0.28, c: INDIGO },
  { r: 1.38, tube: 0.014, tilt: [1.35, -0.7], speed: 0.5, c: RED }, { r: 1.05, tube: 0.018, tilt: [0.9, 0.9], speed: -0.65, c: INDIGO },
];

const glow = (stops: string) => new THREE.ShaderMaterial({
  uniforms: { uA: { value: 1 } }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false,
  vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `varying vec2 vP; uniform float uA; void main(){ float r = length(vP); vec3 c = ${stops}; gl_FragColor = vec4(c * uA, 1.0); }`,
});

export default function Reactor({ state, reduced, nav, onGear }: {
  state: { current: StageState | null }; reduced: boolean; nav: boolean; onGear: (section: string, line: string) => void;
}) {
  const ring = useRef<THREE.Group>(null!), core = useRef<THREE.Group>(null!), orbits = useRef<THREE.Group>(null!);
  const pinions = useRef<(THREE.Group | null)[]>([]);
  const t = useRef(2);
  const { haze, flare } = useMemo(() => ({
    haze: glow("vec3(0.62, 0.02, 0.03) * 0.42 * exp(-r / 1.7) * (1.0 - smoothstep(4.0, 6.9, r))"),
    flare: glow("(vec3(1.0) * exp(-r * r * 34.0) * 2.2 + vec3(0.42, 0.28, 1.5) * exp(-r * 3.6) * 1.1) * (1.0 - smoothstep(1.2, 1.9, r))"),
  }), []);

  useFrame((_, dt) => {
    const s = state.current;
    if (!s) return;
    if (!reduced) t.current += Math.min(dt, 0.1) * s.speed;
    // Scrolling drives the gear train too, so the page feels geared to it.
    const a = t.current * 0.08 + s.morph * 1.1 , on = (1 - s.away) * (1 - s.dive);
    ring.current.rotation.z = a;
    pinions.current.forEach((p, i) => { if (p) p.rotation.z = PINIONS[i] + Math.PI + TAU / 24 - (a - PINIONS[i]) * 5; });
    const pulse = 1 + 0.05 * Math.sin(t.current * 2.4);
    core.current.scale.setScalar(Math.max(0.0001, on) * pulse); core.current.visible = on > 0.01;
    flare.uniforms.uA.value = on * s.dim; haze.uniforms.uA.value = s.dim * Math.min(1, 0.35 + s.size * 0.6);
    const jet = Math.max(0, 1 - Math.abs(s.morph - SHAPES.indexOf("aircraft"))); // clear the rings off the jet
    orbits.current.children.forEach((o, i) => {
      const c = ORBITS[i];
      o.rotation.set(c.tilt[0] + t.current * c.speed, c.tilt[1] + t.current * c.speed * 0.6, 0);
      o.scale.setScalar(1 + s.away * (1.98 / c.r - 1)); // open up to frame the shape
      ((o as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = (0.9 - s.away * 0.62) * (1 - 0.85 * jet) * Math.min(1, s.dim);
    });
  });

  return (
    <>
      <mesh material={haze} position={[0, 0, -0.6]} renderOrder={-2} raycast={() => null}><planeGeometry args={[14, 14]} /></mesh>
      <group ref={ring}><GearRing r={2.2} teeth={60} tooth={0.055} inner={1.98} edge={RED} /></group>
      {PINIONS.map((a, i) => (
        <Pinion key={a} ref={(g) => { pinions.current[i] = g; }} x={Math.cos(a) * 2.64} y={Math.sin(a) * 2.64} edge={INDIGO}
          nav={nav} label={GEARS[i].label} onClick={() => onGear(GEARS[i].id, GEARS[i].line)} />
      ))}
      <group ref={orbits}>
        {ORBITS.map((o) => (
          <mesh key={o.r} raycast={() => null}>
            <torusGeometry args={[o.r, o.tube, 6, 128]} />
            <meshBasicMaterial color={new THREE.Color(...o.c)} toneMapped={false} transparent />
          </mesh>
        ))}
      </group>
      <group ref={core}>
        <GearRing r={0.42} teeth={14} tooth={0.045} inner={0.3} depth={0.1} edge={INDIGO} />
        <mesh raycast={() => null}><sphereGeometry args={[0.17, 32, 32]} /><meshBasicMaterial color={[2.2, 2.1, 2.8]} toneMapped={false} /></mesh>
      </group>
      <mesh material={flare} position={[0, 0, 0.2]} renderOrder={2} raycast={() => null}><planeGeometry args={[4, 4]} /></mesh>
    </>
  );
}
