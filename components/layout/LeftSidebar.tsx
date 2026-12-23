"use client";

import ClockPanel from "@/components/panels/ClockPanel";
import AboutPanel from "@/components/panels/AboutPanel";
import SkillsPanel from "@/components/panels/SkillsPanel";
import LocationPanel from "@/components/panels/LocationPanel";
import OperatorPanel from "@/components/panels/OperatorPanel";
import DiagnosticsPanel from "@/components/panels/DiagnosticsPanel";
import VoicePanel from "@/components/panels/VoicePanel";
import AtmosphericPanel from "@/components/panels/AtmosphericPanel";

interface LeftSidebarProps {
  booted: boolean;
}

const PANELS = [
  { id: "about",       Component: AboutPanel       },
  { id: "skills",      Component: SkillsPanel      },
  { id: "clock",       Component: ClockPanel       },
  { id: "location",    Component: LocationPanel    },
  { id: "operator",    Component: OperatorPanel    },
  { id: "diagnostics", Component: DiagnosticsPanel },
  { id: "voice",       Component: VoicePanel       },
  { id: "atmospheric", Component: AtmosphericPanel },
];

// Each panel fades in with scroll (`hud-item`, staggered by --hud-delay).
export default function LeftSidebar({ booted }: LeftSidebarProps) {
  return (
    <aside
      className="sidebar-border-r w-full bg-[#050a0a] md:min-h-full flex flex-col gap-2 p-3"
    >
      {PANELS.map(({ id, Component }, i) => (
        <div
          key={id}
          className="hud-item"
          style={{ ["--hud-delay" as string]: Math.min(0.5, 0.12 + i * 0.07) }}
        >
          <Component shouldAnimate={booted} />
        </div>
      ))}
    </aside>
  );
}
