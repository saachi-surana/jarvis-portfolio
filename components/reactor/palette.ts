import type { ReactorMode } from "@/lib/store";
import { useThemeStore, type Theme } from "@/lib/theme";

// Reactor colors per theme. Deep red is too dark for the bloom pass, so the red
// set draws its own glow (halos, haze).
interface RingLook { color: string; intensity: number; hot?: boolean; // hot = turns dive.ring red in the dive
  halo?: { color: string; strength: number; falloff: number } }
type Modes = Record<Exclude<ReactorMode, "online">, string>;
export interface Palette {
  rings: RingLook[];                    // outermost first, same order as RINGS
  zone: { experience: string; projects: string }; // outer ring, by cursor zone
  mode: { ring: Modes; core: Modes; burst: Modes };
  core: string; line: string;           // line = casing, ticks, corona, burst
  dive: { core: string; intensity: number; ring?: string };
  coreGlow?: { radius: number; strength: number }; // white light around the core
  haze?: Record<ReactorMode, string>;
  dots: string[];
  bloom: number; // share of the usual bloom; in red only white blooms, and too much turns the haze pink
}

const RASPBERRY = { color: "#962c98", strength: 0.6, falloff: 4 };
const BLOOD = { color: "#d00030", strength: 0.58, falloff: 5 };
const WHITE = { color: "#ffffff", strength: 0.34, falloff: 4 };
const EMBER = { color: "#d00030", strength: 0.26, falloff: 6 };

const CIRCUIT = { color: "#009a3a", strength: 0.6, falloff: 4 };

const PALETTES: Record<Theme, Palette> = {
  red: {
    // No green in the reds: at this brightness even a little turns them orange.
    // The outer red rings get only a faint halo; the white one blooms.
    rings: [
      { color: "#bc0026", intensity: 3.0, halo: EMBER }, { color: "#a80024", intensity: 2.8, halo: EMBER },
      { color: "#942c92", intensity: 1.45, halo: RASPBERRY }, { color: "#bc0026", intensity: 3.0, halo: EMBER },
      { color: "#782a80", intensity: 1.65, halo: RASPBERRY }, { color: "#cc002a", intensity: 3.0, halo: BLOOD },
      // White-hot center, like the blue theme. Kept low, with their own tight
      // glow: a strong bloom would wash the reds out to pink.
      { color: "#ffffff", intensity: 1.08, hot: true, halo: WHITE }, { color: "#ffffff", intensity: 1.15, hot: true, halo: WHITE },
      { color: "#ffffff", intensity: 1.3, hot: true, halo: WHITE }, { color: "#ffffff", intensity: 2.0, hot: true },
    ],
    zone: { experience: "#8e2a80", projects: "#e81a3c" },
    mode: {
      ring:  { "red-alert": "#ffae2b", stealth: "#1a0a2e", overdrive: "" },
      core:  { "red-alert": "#ffa51f", stealth: "#220840", overdrive: "#ffffff" },
      burst: { "red-alert": "#ffb84d", stealth: "#4a2080", overdrive: "#ffffff" },
    },
    core: "#ffffff", line: "#e0183c",
    dive: { core: "#ff0a08", intensity: 9, ring: "#e00a10" }, // white over red haze turns pink
    coreGlow: { radius: 1.25, strength: 0.34 },
    haze: { online: "#ff2c4c", "red-alert": "#ffae2b", stealth: "#2a0a1c", overdrive: "#ff3c50" },
    // Lighter than the UI palette: single-pixel dots in dark red vanish on black.
    dots: ["#ff4059", "#d06ac2", "#dc1a38"],
    bloom: 0.55,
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
    bloom: 1,
  },
};

export const usePalette = () => PALETTES[useThemeStore((s) => s.theme)];
