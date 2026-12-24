import type { ReactorMode } from "@/lib/store";
import { useThemeStore, type Theme } from "@/lib/theme";

// Reactor colors per theme. Deep red is too dark for the bloom pass, so the red
// set draws its own glow (halos, haze); the original blue blooms by itself.
interface RingLook { color: string; intensity: number; halo?: { color: string; strength: number; falloff: number } }
type Modes = Record<Exclude<ReactorMode, "online">, string>;
export interface Palette {
  rings: RingLook[];                    // outermost first, same order as RINGS
  zone: { experience: string; projects: string }; // outer ring, by cursor zone
  mode: { ring: Modes; core: Modes; burst: Modes };
  core: string; line: string;           // line = casing, ticks, corona, burst
  dive: { core: string; intensity: number; ring?: string };
  coreGlow: boolean;
  haze?: Record<ReactorMode, string>;
  dots: string[];
}

const RASPBERRY = { color: "#a02c8c", strength: 0.45, falloff: 4 };
const BLOOD = { color: "#d00a1e", strength: 0.4, falloff: 6 };

const PALETTES: Record<Theme, Palette> = {
  red: {
    // The three outer red rings stay thin clean lines; the white one blooms.
    rings: [
      { color: "#a80c28", intensity: 2.5 }, { color: "#980b25", intensity: 2.4 },
      { color: "#8e2a80", intensity: 1.35, halo: RASPBERRY }, { color: "#a80c28", intensity: 2.5 },
      { color: "#6e2163", intensity: 1.5, halo: RASPBERRY }, { color: "#c40d2c", intensity: 2.5, halo: BLOOD },
      { color: "#d1102f", intensity: 3.0, halo: BLOOD }, { color: "#d0081a", intensity: 2.8, halo: BLOOD },
      { color: "#d00010", intensity: 2.2, halo: BLOOD }, { color: "#ffffff", intensity: 2.2 },
    ],
    zone: { experience: "#8e2a80", projects: "#d41233" },
    mode: {
      ring:  { "red-alert": "#ffae2b", stealth: "#1a0a2e", overdrive: "" },
      core:  { "red-alert": "#ffa51f", stealth: "#220840", overdrive: "#ffffff" },
      burst: { "red-alert": "#ffb84d", stealth: "#4a2080", overdrive: "#ffffff" },
    },
    core: "#ffffff", line: "#b80f2e",
    dive: { core: "#ff0a08", intensity: 9, ring: "#e00a10" }, // white over red haze turns pink
    coreGlow: true,
    haze: { online: "#ff2c4c", "red-alert": "#ffae2b", stealth: "#2a0a1c", overdrive: "#ff3c50" },
    // Lighter than the UI palette: single-pixel dots in dark red vanish on black.
    dots: ["#ff3350", "#c25ab4", "#c4142e"],
  },
  blue: {
    rings: [
      { color: "#00e5ff", intensity: 2.5 }, { color: "#00b8cc", intensity: 2.0 },
      { color: "#c084fc", intensity: 2.0 }, { color: "#00e5ff", intensity: 2.5 },
      { color: "#9b5fd4", intensity: 1.8 }, { color: "#5cddf0", intensity: 2.5 },
      { color: "#a8ecff", intensity: 3.0 }, { color: "#c8f4ff", intensity: 3.5 },
      { color: "#e0f7ff", intensity: 4.5 }, { color: "#f0faff", intensity: 6.0 },
    ],
    zone: { experience: "#00ccaa", projects: "#20f0ff" },
    mode: {
      ring:  { "red-alert": "#ff3333", stealth: "#1a0a2e", overdrive: "" },
      core:  { "red-alert": "#ff2222", stealth: "#220840", overdrive: "#ffffff" },
      burst: { "red-alert": "#ff4444", stealth: "#4a2080", overdrive: "#ffffff" },
    },
    core: "#e0f8ff", line: "#00e5ff",
    dive: { core: "#ffffff", intensity: 14 },
    coreGlow: false,
    dots: ["#00e5ff", "#c084fc", "#00b8cc"],
  },
};

export const usePalette = () => PALETTES[useThemeStore((s) => s.theme)];
