"use client";

import { useEffect } from "react";
import { loadTheme, toggleTheme, useThemeStore } from "@/lib/theme";

// Each cell shows its theme's two real on-screen colors, split corner to corner.
const cell = (main: string, second: string) => ({ color: main, background: `linear-gradient(135deg, ${main} 55%, ${second} 55%)` });

// Top-corner switch between the red theme and the cyan and green one. Two color
// cells, the active one outlined and glowing; `label` adds the // THEME text beside them.
export default function ThemeSwitch({ label = false, className = "" }: { label?: boolean; className?: string }) {
  const blue = useThemeStore((s) => s.theme === "blue");
  useEffect(loadTheme, []);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={blue}
      aria-label="Blue theme"
      title={blue ? "Switch to red" : "Switch to blue"}
      onClick={toggleTheme}
      className={`theme-switch ${className}`}
    >
      {label && <span>// Theme</span>}
      <span aria-hidden className="theme-cells">
        <i data-on={!blue} style={cell("#f01432", "#a03498")} />
        <i data-on={blue} style={cell("#1af0ff", "#12a04c")} />
      </span>
    </button>
  );
}
