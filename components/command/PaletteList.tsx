"use client";

import { useEffect, useRef } from "react";
import type { Command } from "@/lib/commands";

// Grouped, scrollable result list for the command palette.
export default function PaletteList({ items, active, onHover, onRun }: {
  items: Command[]; active: number; onHover: (i: number) => void; onRun: (i: number) => void;
}) {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  if (!items.length) {
    return <p className="px-4 py-5 font-mono text-[0.9rem] tracking-[0.12em] text-[#b3a3a7] uppercase">NO MATCHING COMMAND</p>;
  }
  return (
    <ul id="palette-list" role="listbox" ref={list} data-lenis-prevent className="max-h-[50svh] overflow-y-auto overscroll-contain py-1">
      {items.map((c, i) => (
        <li key={c.id}>
          {(i === 0 || items[i - 1].group !== c.group) && (
            <p className="px-4 pt-3 pb-1 font-mono text-[0.8rem] tracking-[0.2em] text-[#c2a5ac] uppercase" aria-hidden>
              // {c.group}
            </p>
          )}
          <div id={`cmd-${c.id}`} role="option" aria-selected={i === active} data-i={i}
            onMouseMove={() => onHover(i)} onClick={() => onRun(i)}
            className={`flex items-baseline gap-3 px-4 py-2 cursor-pointer ${i === active ? "bg-[rgba(184,15,46,0.08)]" : ""}`}>
            <span className={`font-mono text-[0.9rem] w-3 ${i === active ? "text-[#e3264a]" : "text-transparent"}`} aria-hidden>&gt;</span>
            <span className={`shrink-0 whitespace-nowrap font-ui font-semibold text-[1.2rem] tracking-[0.06em] uppercase ${i === active ? "text-[#e3264a]" : "text-white"}`}>
              {c.label}
            </span>
            {c.hint && <span className="min-w-0 font-ui text-[1.05rem] text-[#b3a3a7] truncate">{c.hint}</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}
