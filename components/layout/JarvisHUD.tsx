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
type Side = React.ComponentType<{ booted: boolean }>;
interface Props { Left?: Side; Right?: Side; Id?: React.ComponentType<{ target?: boolean }> }

export default function JarvisHUD({ Left = LeftSidebar, Right = RightSidebar, Id = OperatorIDPanel }: Props) {
  // `booted` latches once the HUD has powered on: starts gauge fills, the
  // panel stagger and the JARVIS greeting.
  const [booted, setBooted] = useState(false);
  useEffect(() => {
    const check = () => { if (scrollStore.getState().p >= 0.8) setBooted(true); };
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
        <Id target />
      </div>

      <div className="hud-grid">
        <div className="hud-power hud-col-left" style={{ ["--hud-delay" as string]: 0 }}>
          <Left booted={booted} />
        </div>
        <div className="hud-power hud-center" style={{ ["--hud-delay" as string]: 0.05 }}>
          <CenterPanel booted={booted} />
        </div>
        <div className="hud-power hud-col-right" style={{ ["--hud-delay" as string]: 0.06 }}>
          <Right booted={booted} />
        </div>
      </div>

      <div className="hud-power" style={{ ["--hud-delay" as string]: 0.45 }}>
        <BottomBar />
      </div>
    </div>
  );
}
