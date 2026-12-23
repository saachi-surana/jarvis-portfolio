"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { buildCommands, matchCommands } from "@/lib/commands";
import { useProfile } from "@/lib/profile";
import { usePaletteHotkey } from "./usePaletteHotkey";
import PaletteList from "./PaletteList";

// ⌘K / Ctrl+K command palette styled as the JARVIS terminal. Portaled to
// body so it sits above the HUD and the canvas labels.
export default function CommandPalette() {
  const router = useRouter();
  const me = useProfile();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const cmds = useMemo(() => (me ? me.commands() : buildCommands(router)), [router, me]);
  const shown = useMemo(() => matchCommands(cmds, q), [cmds, q]);

  usePaletteHotkey(open, setOpen);

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      input.current?.focus();
    } else {
      setQ(""); setActive(0);
      returnFocus.current?.focus?.({ preventScroll: true });
    }
  }, [open]);
  useEffect(() => setActive(0), [q]);

  if (!open) return null;
  const run = (i: number) => {
    const c = shown[i];
    if (!c) return;
    setOpen(false);
    returnFocus.current = null;
    setTimeout(c.run, 0);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(shown.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); run(active); }
  };

  return createPortal(
    <div className="fixed inset-0 z-[2147482000] flex items-start justify-center px-4 pt-[12svh] bg-black/70"
      onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div role="dialog" aria-modal="true" aria-label="JARVIS command palette"
        className="panel relative w-full max-w-xl bg-[#090304]">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(184,15,46,0.18)]">
          <span className="font-mono text-[0.9rem] text-[#c2a5ac] shrink-0" aria-hidden>JARVIS://</span>
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
            placeholder="type a command or project"
            role="combobox" aria-expanded="true" aria-controls="palette-list"
            aria-activedescendant={shown[active] ? `cmd-${shown[active].id}` : undefined}
            aria-label="Command"
            className="flex-1 min-w-0 bg-transparent focus-visible:outline-none font-mono text-[1rem] text-white placeholder:text-[#b3a3a7] outline-none" />
          <span className="font-mono text-[0.8rem] tracking-[0.15em] text-[#b3a3a7] uppercase [@media(hover:none)]:hidden">ESC</span>
        </div>
        <PaletteList items={shown} active={active} onHover={setActive} onRun={run} />
      </div>
    </div>,
    document.body,
  );
}
