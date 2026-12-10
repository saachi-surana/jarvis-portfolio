"use client";

import { useEffect, useState } from "react";

// Box of the visual viewport (what the user actually sees) in layout-viewport
// coordinates. iOS Safari can offset the visual viewport from the layout
// viewport (toolbars, pinch zoom), which pushes `fixed; top: 0` content out of
// view. Full-screen overlays position themselves with this instead.
export function useVisualViewportBox(): { top: number; height: number | string } {
  const [box, setBox] = useState<{ top: number; height: number | string }>({ top: 0, height: "100%" });
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const update = () => setBox({ top: Math.max(0, vv.offsetTop), height: vv.height });
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, []);
  return box;
}
