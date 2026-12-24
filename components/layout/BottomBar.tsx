"use client";

"use client";

import { useEffect, useState } from "react";
import { useProfile } from "@/lib/profile";
import { scrollToTop } from "@/lib/scrollProgress";

// Footer. The live clock lives in the Clock panel, so the footer shows only
// the date (it used to duplicate the clock). Every label is nowrap and the
// lower-priority ones drop out on narrow screens instead of wrapping.
export default function BottomBar() {
  const me = useProfile();
  const [date, setDate] = useState("");

  useEffect(() => {
    setDate(
      new Date()
        .toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" })
        .toUpperCase(),
    );
  }, []);

  const label = "font-mono text-[0.85rem] text-[#b3a3a7] tracking-[0.2em] uppercase whitespace-nowrap";
  return (
    <footer
      style={{ borderTop: "1px solid rgb(var(--c-red) / calc(0.18 * var(--glow)))", paddingBottom: "env(safe-area-inset-bottom)" }}
      className="flex items-center gap-6 px-4 sm:px-6 min-h-8 py-2 bg-[#090304] shrink-0 overflow-hidden"
    >
      <div className="flex items-center gap-6 min-w-0 flex-1">
        <button
          onClick={scrollToTop}
          className="font-mono text-[0.8rem] text-[#b3a3a7] tracking-[0.2em] uppercase whitespace-nowrap hover:text-[#e3264a] transition-colors duration-200 hidden md:inline"
          style={{ background: "transparent", border: "none", padding: 0 }}
        >
          // RESTART
        </button>
        <span className={label}>// OPERATOR: {me ? `${me.first} ${me.last}` : "SAACHI SURANA"}</span>
        <span className={`${label} hidden 2xl:inline`}>{me?.footer ?? "CS & DATA SCIENCE @ UW"}</span>
      </div>

      <span className="font-mono text-[0.8rem] tracking-[0.2em] text-[#b3a3a7] uppercase whitespace-nowrap hidden xl:inline">
        {!me && "DESIGNED & BUILT BY SAACHI SURANA"}
      </span>

      <div className="flex items-center justify-end flex-1">
        <span className={`${label} hidden sm:inline`}>{date}</span>
      </div>
    </footer>
  );
}
