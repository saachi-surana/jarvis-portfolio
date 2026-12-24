"use client";

import Panel from "@/components/ui/Panel";
import DataRow from "@/components/ui/DataRow";
import CircularGauge from "@/components/ui/CircularGauge";
import ExperiencePanel from "@/components/panels/ExperiencePanel";
import ProfileButton from "@/components/panels/ProfileButton";
import { ACTIVITIES, ARHAN, AWARDS, INTERNSHIP, OFF_DUTY, SERVICE, SERVICE_HOURS } from "@/lib/arhan";
import { ARHAN_BUILDS } from "@/lib/arhanBuilds";
import HoursCounter from "./HoursCounter";

// Arhan's HUD panels, built from the main site's panel parts.
export interface PanelProps { shouldAnimate?: boolean }
const BODY = "font-ui font-normal text-[1.2rem] text-[#e9e0e2] leading-[1.6] tracking-[0.01em]";
const LINE = { borderTop: "1px solid rgba(184,15,46,0.12)" };

export function IdPanel({ target }: { target?: boolean }) {
  return (
    <Panel corner="both" sectionId="operator-id" dataOperatorTarget={target}>
      <ProfileButton />
      <h2 className="font-mono text-[0.85rem] tracking-[0.2em] text-[#c2a5ac] uppercase mb-3">// OPERATOR_ID</h2>
      <p className="font-ui font-bold text-[2rem] tracking-[0.06em] text-white uppercase leading-none mb-1">{ARHAN.name}</p>
      <p className="font-mono text-[0.9rem] tracking-[0.12em] text-[#e3264a] uppercase">{ARHAN.school}</p>
    </Panel>
  );
}

export function AboutPanel() {
  return (
    <Panel label="// ABOUT">
      <p className={`${BODY} mb-4`}>{ARHAN.tagline}</p>
      <DataRow label="SCHOOL" value={ARHAN.school.toUpperCase()} />
      <DataRow label="CLASS" value="2028" />
      <DataRow label="ROBOTICS" value="FRC TEAM 1899" valueColor="cyan" />
    </Panel>
  );
}

export function OffDutyPanel() {
  return (
    <Panel label="// OFF_DUTY" sectionId="skills">
      <ul className="flex flex-wrap gap-1.5">
        {OFF_DUTY.map((o) => (
          <li key={o} className="font-ui font-medium text-[1.15rem] leading-tight tracking-[0.03em] text-[#e9e0e2] px-2 py-[5px]"
            style={{ border: "1px solid rgba(184,15,46,0.22)", background: "rgba(184,15,46,0.03)" }}>{o}</li>
        ))}
      </ul>
    </Panel>
  );
}

export function ActivitiesPanel() {
  return (
    <Panel label="// LEADERSHIP_AND_ACTIVITIES" sectionId="activities">
      <ul>
        {ACTIVITIES.map((a) => (
          <li key={a.name} className="py-2" style={LINE}>
            <span className="block font-ui font-semibold text-[1.2rem] leading-tight text-white">{a.name}</span>
            {a.role && <span className="block font-ui text-[1.05rem] leading-[1.35] text-[#e9e0e2] mt-[2px]">{a.role}</span>}
          </li>
        ))}
      </ul>
    </Panel>
  );
}

// Same four gauges as the main site, reading his real numbers.
export function DiagnosticsPanel({ shouldAnimate }: PanelProps) {
  const gauges = [
    { label: "POWER", sub: "SERVICE HRS", value: SERVICE_HOURS, color: "cyan" as const },
    { label: "GRID", sub: "BUILDS", value: ARHAN_BUILDS.length, color: "purple" as const },
    { label: "SHIELD", sub: "AWARDS", value: AWARDS.flatMap((a) => a.items).length, color: "purple" as const },
    { label: "COMMS", sub: "ACTIVITIES", value: ACTIVITIES.length, color: "cyan" as const },
  ];
  return (
    <Panel label="// DIAGNOSTICS">
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 place-items-center">
        {gauges.map((g) => (
          <CircularGauge key={g.label} value={g.value} max={g.value} unit="" label={g.label} sublabel={g.sub} color={g.color} size={104} shouldAnimate={shouldAnimate} />
        ))}
      </div>
    </Panel>
  );
}

const JOB = [{
  id: "01", role: INTERNSHIP.role.toUpperCase(), company: INTERNSHIP.company.toUpperCase(), date: INTERNSHIP.when.toUpperCase(),
  desc: `${INTERNSHIP.summary} ${INTERNSHIP.parts.map((p) => `${p.label}: ${p.text[0].toLowerCase()}${p.text.slice(1)}`).join(" ")}`,
}];
export const JobPanel = () => <ExperiencePanel entries={JOB} />;

export function AwardsPanel() {
  return (
    <Panel label="// AWARDS" sectionId="awards">
      <div className="flex flex-col gap-4">
        {AWARDS.map((g) => (
          <div key={g.source}>
            <p className="font-mono text-[0.8rem] tracking-[0.12em] uppercase text-[var(--accent-text)]">{g.kind}</p>
            <h3 className="font-ui font-semibold text-[1.2rem] leading-tight text-white mt-[2px] mb-2">{g.source}</h3>
            <ul>
              {g.items.map((i) => (
                <li key={i.name + i.detail} className="flex flex-wrap justify-between gap-x-4 py-[6px]" style={LINE}>
                  <span className="font-ui text-[1.15rem] leading-[1.35] text-[#e9e0e2]">{i.name}</span>
                  {i.detail && <span className="font-ui text-[1.05rem] text-[#c2a5ac]">{i.detail}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function ServicePanel() {
  return (
    <Panel label="// SERVICE" sectionId="service" corner="both">
      <HoursCounter hours={SERVICE_HOURS} />
      <h3 className="font-ui font-semibold text-[1.2rem] text-white mt-5 mb-1">{SERVICE.org}</h3>
      {SERVICE.steps.map((s) => <DataRow key={s.grade} label={s.grade} value={s.role} />)}
    </Panel>
  );
}
