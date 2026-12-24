import type { ReactorMode } from "@/lib/store";

// ─── Color tokens ─────────────────────────────────────────────────────────────
export const C_CYAN       = "#b80f2e";
export const C_CYAN_DIM   = "#7d0a22";
export const C_PURPLE     = "#8e2a80";
export const C_PURPLE_DIM = "#6e2163";
export const C_WHITE      = "#ffffff";
export const C_BODY       = "#e9e0e2";
export const C_MUTED      = "#857579";
export const C_MUTED_DARK = "#63565a";
export const C_SECONDARY  = "#b3a3a7";
export const C_BG         = "#000000";
export const C_BG_PANEL   = "#0e0407";
export const C_BG_OVERLAY = "#060203";

// ─── Border / shadow ─────────────────────────────────────────────────────────
export const CYAN_BORDER     = "rgb(var(--c-red) / calc(0.25 * var(--glow)))";
export const CYAN_BORDER_DIM = "rgb(var(--c-red) / calc(0.12 * var(--glow)))";
export const CYAN_GHOST      = "rgb(var(--c-red) / calc(0.08 * var(--glow)))";
export const GLOW_INSET      = "inset 0 0 12px rgb(var(--c-red) / calc(0.04 * var(--glow)))";

// ─── Animation timing ────────────────────────────────────────────────────────
export const DUR_CHAT_CHAR    = 25;   // ms — JarvisChat typewriter
export const DUR_BOOT_CHAR    = 32;   // ms — BootSequence typewriter
export const SPRING_STIFFNESS = 300;
export const SPRING_DAMPING   = 30;
export const EASE_REVEAL      = [0.16, 1, 0.3, 1] as const;

// ─── Reactor mode config ─────────────────────────────────────────────────────
export const MODE_COLORS: Record<ReactorMode, string> = {
  "online":    "",
  "red-alert": "#ffae2b",
  "stealth":   "#1a0a2e",
  "overdrive": "",
};

export const MODE_INTENSITY_MULT: Record<ReactorMode, number> = {
  "online":    1.0,
  "red-alert": 1.6,
  "stealth":   0.22,
  "overdrive": 2.8,
};

export const MODE_SPEED_MULT: Record<ReactorMode, number> = {
  "online":    1.0,
  "red-alert": 1.4,
  "stealth":   0.28,
  "overdrive": 2.6,
};

// ─── Reactor geometry ────────────────────────────────────────────────────────
export const CASING_RADIUS = 3.25;
export const CASING_SEG    = 48;
export const CASING_GAP    = 0.045; // radians gap between casing segments
export const TICK_COUNT    = 48;
export const TICK_RADIUS   = 3.05;

// ─── Particle config ─────────────────────────────────────────────────────────
export const BURST_COUNT = 100;
