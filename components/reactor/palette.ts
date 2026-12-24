import type { ReactorMode } from "@/lib/store";
import { useThemeStore, type Theme } from "@/lib/theme";

// Reactor colors per theme. Deep red is too dark for the bloom pass, so the red
// set draws its own glow (halos, haze).
interface RingLook { color: string; intensity: number; hot?: boolean; // hot = turns dive.ring red in the dive
  halo?: Halo }
interface Halo { color: string; strength: number; falloff: number; width: number } // width multiplies the glow's thickness
type Modes = Record<Exclude<ReactorMode, "online">, string>;
export interface Palette {
  rings: RingLook[];                    // outermost first, same order as RINGS
  zone: { experience: string; projects: string }; // outer ring, by cursor zone
  mode: { ring: Modes; core: Modes; burst: Modes };
  core: string; line: string;           // line = casing, ticks, corona, burst
  dive: { core: string; intensity: number; ring?: string };
  coreGlow?: { color: string; radius: number; strength: number }; // light around the core
  haze?: Record<ReactorMode, string>;
  dots: string[];
  thick: number; // ring line thickness, 1 = as in RINGS
  bloom: number; // share of the usual bloom; in red only white blooms, and too much turns the haze pink
}

// Tight and bright at the line, like bloom: wide halos turn into pink fog.
const RASPBERRY: Halo = { color: "#6a2690", strength: 0.7, falloff: 4.5, width: 1.25 };
const WARM: Halo = { color: "#ffdcc0", strength: 0.4, falloff: 5, width: 1.2 };
const BLOOD: Halo = { color: "#d80018", strength: 0.42, falloff: 5, width: 1.1 };
const CIRCUIT: Halo = { color: "#009a3a", strength: 0.6, falloff: 4, width: 1 };

const PALETTES: Record<Theme, Palette> = {
  red: {
    // No green in the reds: at this brightness even a little turns them orange.
    // The intensity is this high so that dark red reaches the bloom pass at all.
    rings: [
      { color: "#bc0010", intensity: 10.5, halo: BLOOD }, { color: "#b00010", intensity: 10.5, halo: BLOOD },
      { color: "#7a2a90", intensity: 1.35, halo: RASPBERRY }, { color: "#bc0010", intensity: 10.5, halo: BLOOD },
      { color: "#6e2880", intensity: 1.55, halo: RASPBERRY }, { color: "#fff0d6", intensity: 1.2, hot: true, halo: WARM },
      // Warm white-hot center. Kept low, with their own tight glow: a strong
      // bloom would wash the reds out to pink.
      { color: "#fff0d6", intensity: 1.35, hot: true, halo: WARM }, { color: "#fff0d6", intensity: 1.5, hot: true, halo: WARM },
      { color: "#fff0d6", intensity: 1.7, hot: true, halo: WARM }, { color: "#fff0d6", intensity: 2.6, hot: true },
    ],
    zone: { experience: "#8e2a80", projects: "#e81a3c" },
    mode: {
      ring:  { "red-alert": "#ffae2b", stealth: "#1a0a2e", overdrive: "" },
      core:  { "red-alert": "#ffa51f", stealth: "#220840", overdrive: "#ffffff" },
      burst: { "red-alert": "#ffb84d", stealth: "#4a2080", overdrive: "#ffffff" },
    },
    core: "#fff6e6", line: "#e0183c",
    dive: { core: "#ff0a08", intensity: 9, ring: "#e00a10" }, // white over red haze turns pink
    coreGlow: { color: "#ffd2c2", radius: 1.45, strength: 0.42 },
    haze: { online: "#ff1a40", "red-alert": "#ffae2b", stealth: "#2a0a1c", overdrive: "#ff3c50" },
    // Lighter than the UI palette: single-pixel dots in dark red vanish on black.
    dots: ["#ff4059", "#d06ac2", "#dc1a38"],
    thick: 1.5,
    bloom: 0.72,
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
    dots: ["#1af0ff", "#1fb866", "#00c8dc"],
    thick: 1,
    bloom: 1,
  },
};

export const usePalette = () => PALETTES[useThemeStore((s) => s.theme)];
