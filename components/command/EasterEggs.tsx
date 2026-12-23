"use client";

import { useEffect } from "react";
import { useJarvisStore } from "@/lib/store";

// Easter eggs (Chunk 8, logged in REVAMP_LOG.md):
// 1. Konami code (↑↑↓↓←→←→BA) → reactor OVERDRIVE + a JARVIS line.
// 2. "self destruct" in the ⌘K palette (lib/commands.ts) → RED ALERT for 4 s,
//    then a stand-down line. Both are cosmetic and touch no content.
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export function selfDestruct() {
  const s = useJarvisStore.getState();
  s.setReactorMode("red-alert");
  s.queueMessage("Self-destruct sequence initiated. T-minus 4 seconds.");
  setTimeout(() => {
    useJarvisStore.getState().setReactorMode("online");
    useJarvisStore.getState().queueMessage("Self-destruct cancelled. Nice try. All systems nominal.");
  }, 4000);
}

export default function EasterEggs() {
  useEffect(() => {
    let i = 0;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = k === KONAMI[i] ? i + 1 : k === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) {
        i = 0;
        const s = useJarvisStore.getState();
        s.setReactorMode("overdrive");
        s.queueMessage("Cheat code accepted. Overdrive engaged. Type 'reset' to stand down.");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
