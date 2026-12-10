import { CASING_RADIUS } from "./constants";

// Camera distances for the arc reactor (fov 50, vertical).
export const SPLASH_Z = 8.5;
export const HUD_Z    = 7.2;

const OUTER_RADIUS = CASING_RADIUS + 0.12; // casing ring + its tube
const TAN_HALF_FOV = Math.tan((25 * Math.PI) / 180);
const PHONE_MAX_W  = 640;
const PHONE_FILL   = 0.42; // reactor radius as a fraction of screen width

// Splash camera z. Desktop keeps 8.5. Below 640px the vertical fov would make
// the reactor wider than the screen, so pull the camera back until the outer
// ring spans ~84% of the width, leaving room for the name block below it.
export function splashCameraZ(width: number, height: number): number {
  if (width >= PHONE_MAX_W || width <= 0 || height <= 0) return SPLASH_Z;
  const fitZ = (OUTER_RADIUS * height) / (2 * TAN_HALF_FOV * PHONE_FILL * width);
  return Math.max(SPLASH_Z, fitZ);
}
