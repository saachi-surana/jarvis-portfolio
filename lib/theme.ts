"use client";

import { create } from "zustand";
import { useProfile } from "./profile";
import tokens from "./themeTokens.json";

// Red (default) or blue and green. CSS follows html[data-theme]
// (see postcss-theme.cjs); canvas and 3D code reads the hooks below. The choice
// is remembered in localStorage and applied before first paint by
// THEME_SCRIPT, so a returning visitor never sees the other theme flash.
export type Theme = "red" | "blue";
const KEY = "jarvis-theme";

export const useThemeStore = create<{ theme: Theme }>(() => ({ theme: "red" }));

function apply(theme: Theme) {
  if (theme === "blue") document.documentElement.dataset.theme = "blue";
  else delete document.documentElement.dataset.theme;
  useThemeStore.setState({ theme });
}

// Called once a themed page is up (the server always renders red).
export function loadTheme() {
  let saved: string | null = null;
  try { saved = localStorage.getItem(KEY); } catch { /* storage blocked */ }
  apply(saved === "blue" ? "blue" : "red");
}

export function setTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-fade");
  setTimeout(() => root.classList.remove("theme-fade"), 600);
  try { localStorage.setItem(KEY, theme); } catch { /* still switches for this visit */ }
  apply(theme);
}

export const toggleTheme = () => setTheme(useThemeStore.getState().theme === "blue" ? "red" : "blue");

// /arhan has its own colors and never turns blue.
export function useTheme(): Theme {
  const theme = useThemeStore((s) => s.theme);
  return useProfile() ? "red" : theme;
}

// "220, 21, 56" for canvas drawing, which can't read CSS variables.
export function useRgb(name: keyof typeof tokens): string {
  const [written, blue, bright = written] = tokens[name] as string[];
  const theme = useTheme();
  const hex = useProfile() ? written : theme === "blue" ? blue : bright;
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
}
