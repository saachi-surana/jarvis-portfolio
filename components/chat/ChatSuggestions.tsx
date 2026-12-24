"use client";

// Quick-command chips under the JARVIS chat so visitors know what to ask.
// Each chip sends its command through the same path as typed input.
import { useProfile } from "@/lib/profile";

const SUGGESTIONS = [
  { label: "PROJECTS",   command: "projects"   },
  { label: "EXPERIENCE", command: "experience" },
  { label: "SKILLS",     command: "skills"     },
  { label: "CONTACT",    command: "contact"    },
];

interface ChatSuggestionsProps {
  onSelect: (command: string) => void;
  disabled?: boolean;
}

export default function ChatSuggestions({ onSelect, disabled }: ChatSuggestionsProps) {
  const chips = useProfile()?.chips ?? SUGGESTIONS;
  return (
    <div className="flex flex-wrap items-center gap-1.5 px-4 pt-2 shrink-0" role="group" aria-label="Suggested commands">
      <span className="font-mono text-[0.8rem] tracking-[0.18em] text-[#b3a3a7] uppercase mr-1 hidden 2xl:inline">
        TRY:
      </span>
      {chips.map((s) => (
        <button
          key={s.command}
          type="button"
          disabled={disabled}
          onClick={() => onSelect(s.command)}
          className="font-mono text-[0.8rem] tracking-[0.04em] uppercase text-[#e9e0e2] px-[7px] py-[7px] transition-colors duration-150 hover:bg-[rgba(184,15,46,0.08)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#b80f2e] disabled:opacity-70 disabled:cursor-not-allowed"
          style={{ border: "1px solid rgb(var(--c-red) / calc(0.3 * var(--glow)))" }}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
