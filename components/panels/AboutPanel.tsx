"use client";

import Panel from "@/components/ui/Panel";
import DataRow from "@/components/ui/DataRow";

interface AboutPanelProps {
  shouldAnimate?: boolean;
}

export default function AboutPanel(_props: AboutPanelProps) {
  return (
    <Panel label="// ABOUT">
      <p className="font-ui font-normal text-[1.2rem] text-[#e9e0e2] mb-4 leading-[1.6] tracking-[0.01em]">
        CS &amp; Data Science @ UW Seattle. Dean&rsquo;s List. Building AI systems,
        local inference pipelines, and things that feel alive.
      </p>
      <div className="flex flex-col gap-[2px]">
        <DataRow label="DEGREE" value="B.S. CS & DATA SCIENCE" valueColor="white" />
        <DataRow label="MINOR"  value="ENTREPRENEURSHIP"       valueColor="white" />
        <DataRow label="SCHOOL" value="UNIV OF WASHINGTON"     valueColor="white" />
        <DataRow label="STATUS" value="DEAN'S LIST"            valueColor="cyan"  />

        {/* Email — custom link row */}
        <div className="flex justify-between items-baseline gap-3 py-[3px]">
          <span className="font-mono text-[0.8rem] tracking-[0.1em] text-[#b3a3a7] uppercase shrink-0">
            EMAIL
          </span>
          <a
            href="mailto:saachisurana@outlook.com"
            className="font-ui font-semibold text-[1.05rem] text-[#e3264a] hover:text-white transition-colors duration-150 text-right"
            style={{ textDecoration: "underline", textDecorationColor: "rgb(var(--c-red) / calc(0.35 * var(--glow)))" }}
          >
            saachisurana@outlook.com
          </a>
        </div>

        {/* LinkedIn — custom link row */}
        <div className="flex justify-between items-baseline gap-3 py-[3px]">
          <span className="font-mono text-[0.8rem] tracking-[0.1em] text-[#b3a3a7] uppercase shrink-0">
            LINKEDIN
          </span>
          <a
            href="https://linkedin.com/in/saachi-surana"
            target="_blank"
            rel="noopener noreferrer"
            className="font-ui font-semibold text-[1.1rem] text-[#e3264a] hover:text-white transition-colors duration-150 text-right"
            style={{ textDecoration: "underline", textDecorationColor: "rgb(var(--c-red) / calc(0.35 * var(--glow)))" }}
          >
            saachi-surana
          </a>
        </div>
      </div>
    </Panel>
  );
}
