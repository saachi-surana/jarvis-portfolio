import { getTransitionVariant } from "@/lib/transitionVariant";
import type { TransitionVariant } from "@/lib/transitionCurves";

export interface SceneConfig {
  variant: TransitionVariant;
  reduced: boolean;
  lowPower: boolean; // render on demand (scroll/pointer) instead of every frame
  particles: number;
  maxDpr: number;
  effects: "full" | "lite";
}

// Software WebGL (SwiftShader, llvmpipe: no GPU, old/locked-down machines)
// can't afford a continuous bloom loop; those get the low-power path.
function softwareGL(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl");
    if (!gl) return true;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch {
    return true;
  }
}

export function sceneConfig(): SceneConfig {
  const phone = window.matchMedia("(max-width: 639px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const soft = softwareGL();
  const lowPower = reduced || soft;
  return {
    variant: getTransitionVariant(),
    reduced,
    lowPower,
    particles: lowPower ? 700 : phone ? 1200 : 2400,
    maxDpr: lowPower ? 1 : coarse ? 1.5 : 2,
    effects: lowPower || phone ? "lite" : "full",
  };
}
