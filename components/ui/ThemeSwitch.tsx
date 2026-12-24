"use client";

import { useEffect } from "react";
import { loadTheme, toggleTheme, useThemeStore } from "@/lib/theme";

// Top-corner switch between the red theme and the cyan and green one. Two color
// cells, the active one lit; `label` adds the // THEME text beside them.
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
        <i data-on={!blue} style={{ color: "#ff2c4c" }} />
        <i data-on={blue} style={{ color: "#1af0ff" }} />
      </span>
    </button>
  );
}
