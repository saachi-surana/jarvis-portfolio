"use client";

import OperatorIDPanel from "@/components/panels/OperatorIDPanel";
import ProjectsPanel from "@/components/panels/ProjectsPanel";
import ExperiencePanel from "@/components/panels/ExperiencePanel";
import VitalsPanel from "@/components/panels/VitalsPanel";
import NetworkPanel from "@/components/panels/NetworkPanel";

interface RightSidebarProps {
  booted?: boolean;
}

const PANELS = [
  { id: "operator-id", Component: OperatorIDPanel },
  { id: "projects",    Component: ProjectsPanel   },
  { id: "experience",  Component: ExperiencePanel },
  { id: "vitals",      Component: VitalsPanel     },
  { id: "network",     Component: NetworkPanel    },
];

// Each panel fades in with scroll (`hud-item`, staggered by --hud-delay).
export default function RightSidebar({ booted = false }: RightSidebarProps) {
  return (
    <aside
      className="sidebar-border-l w-full bg-[#090304] md:min-h-full flex flex-col gap-2 p-3"
    >
      {PANELS.map(({ id, Component }, i) => (
        <div
          key={id}
          className={`hud-item ${id === "operator-id" ? "hidden md:block" : ""}`}
          style={{ ["--hud-delay" as string]: Math.min(0.5, 0.22 + i * 0.07) }}
        >
          {id === "operator-id" ? <OperatorIDPanel target /> : <Component shouldAnimate={booted} />}
        </div>
      ))}
    </aside>
  );
}
