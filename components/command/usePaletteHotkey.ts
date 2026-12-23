"use client";

import { useEffect } from "react";

// ⌘K / Ctrl+K toggles the palette; Escape closes it. Capture phase + stop so
// TopBar's Escape-to-home and the keyboard scroller don't also react. Other
// components can open it with window.dispatchEvent(new Event("jarvis:palette")).
export function usePaletteHotkey(open: boolean, setOpen: (v: boolean | ((o: boolean) => boolean)) => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); e.stopPropagation(); setOpen((o) => !o);
      } else if (open && e.key === "Escape") {
        e.preventDefault(); e.stopPropagation(); setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("jarvis:palette", onOpen);
    return () => { window.removeEventListener("keydown", onKey, true); window.removeEventListener("jarvis:palette", onOpen); };
  }, [open, setOpen]);
}
