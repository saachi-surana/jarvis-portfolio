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
    return <p className="px-4 py-5 font-mono text-[0.7rem] tracking-[0.12em] text-[#64748b] uppercase">NO MATCHING COMMAND</p>;
  }
  return (
    <ul id="palette-list" role="listbox" ref={list} data-lenis-prevent className="max-h-[50svh] overflow-y-auto overscroll-contain py-1">
      {items.map((c, i) => (
        <li key={c.id}>
          {(i === 0 || items[i - 1].group !== c.group) && (
            <p className="px-4 pt-3 pb-1 font-mono text-[0.55rem] tracking-[0.2em] text-[#00b8cc] uppercase" aria-hidden>
              // {c.group}
            </p>
          )}
          <div id={`cmd-${c.id}`} role="option" aria-selected={i === active} data-i={i}
            onMouseMove={() => onHover(i)} onClick={() => onRun(i)}
            className={`flex items-baseline gap-3 px-4 py-2 cursor-pointer ${i === active ? "bg-[rgba(0,229,255,0.08)]" : ""}`}>
            <span className={`font-mono text-[0.72rem] w-3 ${i === active ? "text-[#00e5ff]" : "text-transparent"}`} aria-hidden>&gt;</span>
            <span className={`shrink-0 whitespace-nowrap font-ui font-semibold text-[0.9rem] tracking-[0.06em] uppercase ${i === active ? "text-[#00e5ff]" : "text-white"}`}>
              {c.label}
            </span>
            {c.hint && <span className="min-w-0 font-ui text-[0.8rem] text-[#94a3b8] truncate">{c.hint}</span>}
          </div>
        </li>
      ))}
    </ul>
  );
}
