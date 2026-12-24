"use client";

import { useRef, useCallback, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ReactorMode } from "@/lib/store";
import { createCoreMaterial } from "./coreShader";
import { createGlowMaterial } from "./glowMaterial";
import { usePalette } from "./palette";

interface CoreProps {
  hovered:      boolean;
  onHover:      (v: boolean) => void;
  mode:         ReactorMode;
  onCoreClick:  () => void;
  spinningUp?:  boolean;
}

export function Core({ hovered, onHover, mode, onCoreClick, spinningUp = false }: CoreProps) {
  const palette     = usePalette();
  const sphereRef   = useRef<THREE.Mesh>(null!);
  const coronaRef   = useRef<THREE.Mesh>(null!);
  const coronaScale = useRef(0);
  const lightRef    = useRef<THREE.PointLight>(null!);
  const clickFlash  = useRef(0);
  // Custom GLSL plasma core; `emissive` / `emissiveIntensity` below map onto
  // its uColor / uIntensity uniforms so the mode logic stays the same.
  const coreMat     = useMemo(createCoreMaterial, []);
  const coreGlow    = useMemo(() => createGlowMaterial(palette.coreGlow?.color ?? "#ffffff", palette.coreGlow?.strength ?? 0, 4), [palette]);
  const coreLink    = useMemo(() => ({
    get emissive() { return coreMat.uniforms.uColor.value as THREE.Color; },
    get emissiveIntensity() { return coreMat.uniforms.uIntensity.value as number; },
    set emissiveIntensity(v: number) { coreMat.uniforms.uIntensity.value = v; },
  }), [coreMat]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    const pulse    = 1 + Math.sin(t * 2.5) * 0.06;
    const targetSc = hovered ? 1.45 * pulse : pulse;
    const curSc    = sphereRef.current.scale.x;
    sphereRef.current.scale.setScalar(curSc + (targetSc - curSc) * 8 * delta);

    coreMat.uniforms.uTime.value = t;
    const mat = coreLink;
    if (clickFlash.current > 0) {
      clickFlash.current -= delta;
      mat.emissiveIntensity = 25;
    } else if (spinningUp) {
      mat.emissive.lerp(new THREE.Color(palette.dive.core), 10 * delta);
      mat.emissiveIntensity += (palette.dive.intensity - mat.emissiveIntensity) * 6 * delta;
    } else {
      const coreColor = mode === "online" ? palette.core : palette.mode.core[mode];
      mat.emissive.lerp(new THREE.Color(coreColor), 4 * delta);
      const targetEI = hovered ? 18 : mode === "overdrive" ? 14 : mode === "stealth" ? 2 : 8;
      mat.emissiveIntensity += (targetEI - mat.emissiveIntensity) * 6 * delta;
    }

    const targetCS = hovered ? 1 : 0;
    coronaScale.current += (targetCS - coronaScale.current) * 8 * delta;
    coronaRef.current.scale.setScalar(Math.max(0, coronaScale.current));
    const cMat = coronaRef.current.material as THREE.MeshStandardMaterial;
    const targetOp = hovered ? 0.07 + Math.sin(t * 4) * 0.025 : 0;
    cMat.opacity += (targetOp - cMat.opacity) * 6 * delta;

    lightRef.current.intensity += ((hovered ? 8 : 3) - lightRef.current.intensity) * 5 * delta;
  });

  const handleClick = useCallback(() => {
    clickFlash.current = 0.12;
    onCoreClick();
  }, [onCoreClick]);

  return (
    <group>
      <mesh onPointerOver={() => onHover(true)} onPointerOut={() => onHover(false)} onClick={handleClick}>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <mesh ref={coronaRef} scale={0}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial color={palette.line} emissive={palette.line} emissiveIntensity={3}
          transparent opacity={0} side={THREE.BackSide} toneMapped={false} depthWrite={false} />
      </mesh>

      <mesh ref={sphereRef} material={coreMat}>
        <sphereGeometry args={[0.16, 48, 48]} />
      </mesh>

      {palette.coreGlow && mode === "online" && !spinningUp && (
        <mesh material={coreGlow} raycast={() => null}><sphereGeometry args={[palette.coreGlow.radius, 48, 48]} /></mesh>
      )}

      <pointLight ref={lightRef} color={palette.line} intensity={3} distance={4} />
    </group>
  );
}
