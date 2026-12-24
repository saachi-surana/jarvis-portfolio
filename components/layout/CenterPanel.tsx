"use client";

import { useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import JarvisChat from "@/components/chat/JarvisChat";
import OperatorOverlay from "@/components/panels/OperatorOverlay";
import OrbitalDisplays from "@/components/effects/OrbitalDisplays";
import ChevronHints from "@/components/effects/ChevronHints";
import ArcReactorOperatorButton from "@/components/reactor/ArcReactorOperatorButton";
import ReactorReadouts from "@/components/reactor/ReactorReadouts";
import { useJarvisStore } from "@/lib/store";
import { useMouseZoneStore, useMouseZone, useMouseZoneTracker } from "@/lib/mouseZoneStore";

interface CenterPanelProps {
  booted?: boolean;
}

// Center column. The reactor itself is drawn by the one persistent canvas
// (components/scene); [data-reactor-slot] is the transparent box it is
// placed into, so the canvas shows through here.
export default function CenterPanel({ booted }: CenterPanelProps) {
  const { showAbout, setShowAbout } = useJarvisStore();
  const slotRef = useRef<HTMLDivElement>(null);
  const setReactorCenter = useMouseZoneStore((s) => s.setReactorCenter);
  const zone = useMouseZone();

  useMouseZoneTracker();

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      setReactorCenter(r.left + r.width / 2, r.top + r.height / 2);
    };
    update();
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    };
    window.addEventListener("resize", update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", onScroll);
    };
  }, [setReactorCenter]);

  return (
    <main
      id="main"
      className="relative h-full w-full flex flex-col overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(rgb(var(--c-red) / calc(0.015 * var(--glow))) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
      }}
    >
      <h2 className="sr-only">Arc reactor and JARVIS chat</h2>
      <div className="reactor-section" ref={slotRef} data-reactor-slot>
        <ArcReactorOperatorButton onOpen={() => setShowAbout(true)} />
        <ReactorReadouts />
        <ChevronHints zone={zone} />
      </div>

      <OrbitalDisplays />

      <div className="chat-section">
        <JarvisChat booted={booted} />
      </div>

      <AnimatePresence>
        {showAbout && (
          <OperatorOverlay key="operator-overlay" onClose={() => setShowAbout(false)} />
        )}
      </AnimatePresence>
    </main>
  );
}
