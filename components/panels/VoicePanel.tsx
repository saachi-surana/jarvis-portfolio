"use client";

import Panel from "@/components/ui/Panel";
import Waveform from "@/components/ui/Waveform";

interface VoicePanelProps {
  shouldAnimate?: boolean;
}

export default function VoicePanel(_props: VoicePanelProps) {
  return (
    <Panel noPadding>
      <div className="p-4 pb-2">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[0.85rem] tracking-[0.2em] text-[#c2a5ac] uppercase">
            // VOICE_ANALYSIS
          </span>
          <span
            className="font-mono text-[0.8rem] tracking-[0.15em] text-[#e9e0e2] uppercase px-1.5 py-0.5"
            style={{ border: "1px solid rgb(var(--c-red) / calc(0.35 * var(--glow)))" }}
          >
            NOMINAL
          </span>
        </div>
      </div>
      <div className="px-4 pb-4 flex justify-center">
        <Waveform width={220} height={38} />
      </div>
    </Panel>
  );
}
