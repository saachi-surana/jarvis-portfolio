import type { ReactorMode } from "@/lib/store";
import { useThemeStore, type Theme } from "@/lib/theme";

// Reactor colors per theme. Deep red is too dark for the bloom pass, so the red
// set draws its own glow (halos, haze).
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

const CIRCUIT = { color: "#009a3a", strength: 0.6, falloff: 4 };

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
  // Bright cyan, which blooms by itself, and dark circuit-board green, which
  // needs a halo.
  blue: {
    rings: [
      { color: "#1af0ff", intensity: 2.7 }, { color: "#00c8dc", intensity: 2.3 },
      { color: "#00852f", intensity: 1.7, halo: CIRCUIT }, { color: "#1af0ff", intensity: 2.7 },
      { color: "#007a2c", intensity: 1.7, halo: CIRCUIT }, { color: "#66ecfb", intensity: 2.7 },
      { color: "#a8f3ff", intensity: 3.0 }, { color: "#c8f8ff", intensity: 3.5 },
      { color: "#e0fbff", intensity: 4.5 }, { color: "#f0fdff", intensity: 6.0 },
    ],
    zone: { experience: "#12a150", projects: "#4df5ff" },
    mode: {
      ring:  { "red-alert": "#ff3333", stealth: "#06281a", overdrive: "" },
      core:  { "red-alert": "#ff2222", stealth: "#04351f", overdrive: "#ffffff" },
      burst: { "red-alert": "#ff4444", stealth: "#0f8a48", overdrive: "#ffffff" },
    },
    core: "#e0fbff", line: "#1af0ff",
    dive: { core: "#ffffff", intensity: 14 },
    coreGlow: false,
    dots: ["#1af0ff", "#1fb866", "#00c8dc"],
  },
};

export const usePalette = () => PALETTES[useThemeStore((s) => s.theme)];
