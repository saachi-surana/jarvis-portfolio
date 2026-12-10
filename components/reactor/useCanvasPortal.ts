"use client";

import { useMemo } from "react";
import { useThree } from "@react-three/fiber";

// drei <Html> portals into the event source by default. The scene's events
// come from document.body, so labels would land in <body> above all panels
// (and overflow the page). Keep them inside the canvas wrapper instead, which
// sits in the fixed background layer.
export function useCanvasPortal(): React.MutableRefObject<HTMLElement> {
  const gl = useThree((s) => s.gl);
  return useMemo(() => ({ current: gl.domElement.parentElement as HTMLElement }), [gl]);
}
