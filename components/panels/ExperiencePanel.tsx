"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Panel from "@/components/ui/Panel";

export interface Entry {
  id: string;
  role: string;
  company: string;
  team?: string; // muted line under the title, e.g. CoreWeave's org
  date: string;
  location?: string;
  desc: string;
}

const ENTRIES: Entry[] = [
  {
    id: "01",
    role: "SOFTWARE ENGINEERING INTERN",
    company: "COREWEAVE",
    team: "PRODUCTION ENGINEERING",
    date: "JUNE 2026 – SEPT 2026",
    location: "BELLEVUE, WA",
    desc: "Built an incident remediation coordinator, a tool that shows engineers which parts of the data center an incident affects, from single machines up to whole racks, and coordinates the fixes across them. Also prototyped an AI-SRE: a multi-agent system that pulls the right context from live infrastructure data to help triage incidents automatically.",
  },
  {
    id: "02",
    role: "UNDERGRADUATE RESEARCHER",
    company: "UW BIOROBOTICS LAB",
    date: "JAN 2026 – PRESENT",
    location: "SEATTLE, WA",
    desc: "Studying how people control their movements in a mouse-tracking task, using control theory to model how they respond to what they see. Right now I'm working out what each person is actually optimizing for, like how they trade off accuracy against effort.",
  },
  {
    id: "03",
    role: "CS & PARTICLE PHYSICS INTERN",
    company: "UW HSU LAB",
    date: "SEP 2024 – JUNE 2025",
    location: "SEATTLE, WA",
    desc: "Stellar object classification using deep learning on telescope observation data.",
  },
  {
    id: "04",
    role: "SOFTWARE ENGINEERING INTERN",
    company: "C2S TECHNOLOGIES",
    date: "JULY 2024 – SEP 2024",
    location: "SEATTLE, WA",
    desc: "Built an end-to-end AI/ML application independently from brief to production.",
  },
  {
    id: "05",
    role: "CO-FOUNDER & CO-PRESIDENT",
    company: "THE FUTURE IS FEMALE",
    date: "SEP 2022 – PRESENT",
    location: "BELLEVUE, WA",
    desc: "STEM education nonprofit teaching technical programming to students across the Seattle area.",
  },
];

interface ExperiencePanelProps {
  entries?: Entry[];
  shouldAnimate?: boolean;
}

export default function ExperiencePanel({ entries = ENTRIES }: ExperiencePanelProps) {
  // The two most recent roles start open so their descriptions are seen.
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["01", "02"]));

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <Panel noPadding sectionId="experience">
      <h2 className="font-mono text-[0.85rem] tracking-[0.2em] text-[#c2a5ac] uppercase px-4 pt-4 pb-0 mb-3">
        // EXPERIENCE
      </h2>
      <div className="pb-2">
        {entries.map((e) => {
          const isOpen = expanded.has(e.id);
          return (
            <div key={e.id} style={{ borderTop: "1px solid rgb(var(--c-red) / calc(0.08 * var(--glow)))" }}>
              <button
                onClick={() => toggle(e.id)}
                aria-expanded={isOpen}
                className="w-full flex items-start gap-3 px-4 py-[10px] text-left group transition-colors duration-150 hover:bg-[rgba(184,15,46,0.06)]"
              >
                {/* ID */}
                <span className="font-mono text-[0.8rem] tracking-[0.1em] text-[#c2a5ac] shrink-0 w-6 tabular-nums mt-[3px]">
                  {e.id}
                </span>

                {/* Role + company */}
                <div className="flex-1 min-w-0">
                  <span
                    className="font-ui font-semibold text-[1.15rem] tracking-[0.04em] text-white group-hover:text-[#e3264a] uppercase transition-colors duration-150 leading-tight block"
                    style={{ textShadow: "0 0 8px rgb(var(--c-white) / calc(0.08 * var(--glow)))" }}
                  >
                    {e.role}
                    <span className="text-[#b3a3a7] mx-1">//</span>
                    <span className="text-[#e3264a]">{e.company}</span>
                  </span>
                  {e.team && (
                    <span className="font-mono text-[0.8rem] tracking-[0.12em] text-[#b3a3a7] uppercase block mt-[3px]">{e.team}</span>
                  )}
                  <span className="font-mono text-[0.8rem] tracking-[0.1em] text-[#b3a3a7] uppercase block mt-[2px]">
                    {e.date}
                  </span>
                </div>

                {/* Expand chevron */}
                <span
                  className="font-mono text-[0.85rem] text-[#b3a3a7] shrink-0 mt-[1px] transition-transform duration-200"
                  style={{ transform: isOpen ? "rotate(90deg)" : "rotate(0deg)" }}
                >
                  &rsaquo;
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="px-4 pb-4 pl-[52px]">
                      {e.location && <p className="font-mono text-[0.8rem] tracking-[0.12em] text-[#b3a3a7] uppercase mb-[3px]">{e.location}</p>}
                      <p className="font-ui font-normal text-[1.2rem] text-[#e9e0e2] leading-[1.6] tracking-[0.01em]">
                        {e.desc}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
