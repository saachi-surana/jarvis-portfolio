"use client";

import SceneCanvas from "@/components/scene/SceneCanvas";
import GearModel from "./GearModel";

const BLOOM = { intensity: 0.9, threshold: 0.45 };

// The main site's canvas, camera and effects with Arhan's reactor in it.
export default function GearCanvas({ onReady }: { onReady: () => void }) {
  return <SceneCanvas onReady={onReady} Model={GearModel} bloom={BLOOM} fixedDpr={1.5} />;
}
