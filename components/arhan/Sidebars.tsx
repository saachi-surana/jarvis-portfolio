"use client";

import ProjectsPanel from "@/components/panels/ProjectsPanel";
import ClockPanel from "@/components/panels/ClockPanel";
import VoicePanel from "@/components/panels/VoicePanel";
import AtmosphericPanel from "@/components/panels/AtmosphericPanel";
import NetworkPanel from "@/components/panels/NetworkPanel";
import { Gallery, Portrait } from "./PhotoPanels";
import { AboutPanel, ActivitiesPanel, AwardsPanel, DiagnosticsPanel, IdPanel, JobPanel, OffDutyPanel, ServicePanel, type PanelProps } from "./Panels";

type Row = { id: string; Component: React.ComponentType<PanelProps>; className?: string };
const LEFT: Row[] = [
  { id: "about", Component: AboutPanel }, { id: "activities", Component: ActivitiesPanel }, { id: "off-duty", Component: OffDutyPanel },
  { id: "clock", Component: ClockPanel }, { id: "diagnostics", Component: DiagnosticsPanel }, { id: "voice", Component: VoicePanel }, { id: "network", Component: NetworkPanel }, { id: "atmospheric", Component: AtmosphericPanel },
];
const RIGHT: Row[] = [
  { id: "operator-id", Component: () => <IdPanel target />, className: "hidden md:block" }, { id: "portrait", Component: Portrait },
  { id: "builds", Component: ProjectsPanel }, { id: "experience", Component: JobPanel }, { id: "awards", Component: AwardsPanel },
  { id: "service", Component: ServicePanel }, { id: "photography", Component: Gallery },
];

// Same column markup and fade-in stagger as the main site's sidebars.
const column = (rows: Row[], border: string, from: number) => function Column({ booted }: { booted: boolean }) {
  return (
    <aside className={`${border} w-full bg-[#090304] md:min-h-full flex flex-col gap-2 p-3`}>
      {rows.map(({ id, Component, className = "" }, i) => (
        <div key={id} className={`hud-item empty:hidden ${className}`} style={{ ["--hud-delay" as string]: Math.min(0.5, from + i * 0.07) }}>
          <Component shouldAnimate={booted} />
        </div>
      ))}
    </aside>
  );
};
export const ArhanLeft = column(LEFT, "sidebar-border-r", 0.12);
export const ArhanRight = column(RIGHT, "sidebar-border-l", 0.22);
