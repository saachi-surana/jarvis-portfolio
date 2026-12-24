"use client";

import Panel from "@/components/ui/Panel";
import ProfileButton from "./ProfileButton";

interface OperatorIDPanelProps {
  shouldAnimate?: boolean;
  target?: boolean; // landing spot for the splash card during the transition
}

export default function OperatorIDPanel({ target }: OperatorIDPanelProps) {
  return (
    <Panel corner="both" sectionId="operator-id" dataOperatorTarget={target}>
      <ProfileButton />
      <h2 className="font-mono text-[0.85rem] tracking-[0.2em] text-[#c2a5ac] uppercase mb-3">
        // OPERATOR_ID
      </h2>
      <p
        className="font-ui font-bold text-[2rem] tracking-[0.06em] text-white uppercase leading-none mb-1"
        style={{ textShadow: "0 0 12px rgb(var(--c-white) / calc(0.1 * var(--glow)))" }}
      >
        SAACHI SURANA
      </p>
      <p className="font-mono text-[0.9rem] tracking-[0.18em] text-[#e3264a] uppercase mb-4">
        STUDENT // DEVELOPER
      </p>
      <div className="flex items-center gap-2">
        <span className="font-mono text-[0.8rem] tracking-[0.18em] text-[#b3a3a7] uppercase">
          GITHUB
        </span>
        <span
          className="font-mono text-[0.8rem] tracking-[0.1em] text-[#b3a3a7]"
          aria-hidden
        >
          /
        </span>
        <a
          href="https://github.com/saachi-surana"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[0.8rem] tracking-[0.08em] text-white hover:text-[#e3264a] transition-colors duration-150"
          style={{ textDecoration: "underline", textDecorationColor: "rgb(var(--c-red) / calc(0.35 * var(--glow)))" }}
        >
          saachi-surana
        </a>
      </div>
    </Panel>
  );
}
