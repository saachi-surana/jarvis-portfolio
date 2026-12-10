"use client";

import { useEffect, useState } from "react";
import TopBar from "./TopBar";
import BottomBar from "./BottomBar";
import LeftSidebar from "./LeftSidebar";
import CenterPanel from "./CenterPanel";
import RightSidebar from "./RightSidebar";
import OperatorIDPanel from "@/components/panels/OperatorIDPanel";
import { scrollStore } from "@/lib/scrollProgress";

// The HUD. Each block powers on as the transition finishes (`hud-power`,
// staggered by --hud-delay, driven by --hud-on from HudStage). One page-wide
// scroll: no independently scrolling columns; on desktop the center column
// (reactor + chat) stays in view while the sidebars scroll past.
export default function JarvisHUD() {
  // `booted` latches once the HUD has powered on: starts gauge fills, the
  // panel stagger and the JARVIS greeting.
  const [booted, setBooted] = useState(false);
  useEffect(() => {
    const check = () => { if (scrollStore.getState().p >= 0.9) setBooted(true); };
    check();
    return scrollStore.subscribe(check);
  }, []);

  return (
    <div className="flex flex-col min-h-[100svh] relative">
      <div className="hud-power md:sticky md:top-0 z-30" style={{ ["--hud-delay" as string]: 0 }}>
        <TopBar />
      </div>

      {/* Phones: name first, so the operator card has a place to land. */}
      <div className="md:hidden px-3 pt-3 hud-power" style={{ ["--hud-delay" as string]: 0.1 }}>
        <OperatorIDPanel target />
      </div>

      <div className="flex flex-col md:flex-row md:items-start md:flex-1">
        <div className="hud-power md:w-[280px] md:shrink-0 md:self-stretch" style={{ ["--hud-delay" as string]: 0.2 }}>
          <LeftSidebar booted={booted} />
        </div>
        <div className="hud-power hud-center flex-1 min-w-0" style={{ ["--hud-delay" as string]: 0.05 }}>
          <CenterPanel booted={booted} />
        </div>
        <div className="hud-power md:w-[300px] md:shrink-0 md:self-stretch" style={{ ["--hud-delay" as string]: 0.35 }}>
          <RightSidebar booted={booted} />
        </div>
      </div>

      <div className="hud-power" style={{ ["--hud-delay" as string]: 0.45 }}>
        <BottomBar />
      </div>
    </div>
  );
}
