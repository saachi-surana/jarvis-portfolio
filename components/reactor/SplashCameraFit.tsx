"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { splashCameraZ } from "@/lib/reactorCamera";

// Full-screen splash only: keeps the camera distance in step with the canvas
// size, so on phones (<640px) the whole reactor fits inside the screen.
export default function SplashCameraFit() {
  const camera = useThree((s) => s.camera);
  const size   = useThree((s) => s.size);
  useEffect(() => {
    camera.position.z = splashCameraZ(size.width, size.height);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);
  return null;
}
