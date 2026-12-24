"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

export const CONTACT_EMAIL = "saachisurana@outlook.com";
const TOAST_MS = 5000;

function legacyCopy(text: string): boolean {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  ta.remove();
  return ok;
}

// TopBar "// CONTACT": copies the email and shows a HUD toast with a mailto
// link. The toast is a polite live region; it stays open while hovered or
// focused, and Escape closes it.
export default function ContactButton() {
  const [toast, setToast] = useState<"copied" | "failed" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hold = useRef(false);

  const close = useCallback(() => setToast(null), []);
  const schedule = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { if (!hold.current) setToast(null); }, TOAST_MS);
  }, []);

  const copy = useCallback(async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      ok = true;
    } catch {
      ok = legacyCopy(CONTACT_EMAIL); // older browsers / blocked clipboard API
    }
    setToast(ok ? "copied" : "failed");
    schedule();
  }, [schedule]);

  useEffect(() => {
    if (!toast) return;
    // Capture phase + stopImmediatePropagation: Escape closes the toast
    // without also triggering TopBar's Escape-to-home scroll.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation();
      close();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [toast, close]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  // Portal target: document.body, so the toast escapes JarvisHUD's
  // transform-gpu stacking context and sits above panels and overlays.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const holdOn = () => { hold.current = true; };
  const holdOff = () => { hold.current = false; schedule(); };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy email address ${CONTACT_EMAIL}`}
        className="font-mono text-[0.85rem] tracking-[0.06em] sm:tracking-[0.2em] whitespace-nowrap uppercase text-[#e3264a] px-2 py-1 transition-colors duration-150 hover:bg-[rgba(184,15,46,0.08)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#b80f2e]"
        style={{ border: "1px solid rgb(var(--c-red) / calc(0.35 * var(--glow)))", background: "transparent" }}
      >
        <span className="max-[389px]:hidden">// </span>CONTACT
      </button>

      {mounted && createPortal(
      <div aria-live="polite" role="status" className="fixed right-4 top-[60px] z-[2147483000] pointer-events-none">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={holdOn} onMouseLeave={holdOff} onFocus={holdOn} onBlur={holdOff}
              className="relative pointer-events-auto px-4 py-3 bg-[#0e0407] min-w-[230px]"
              style={{ border: "1px solid rgb(var(--c-red) / calc(0.45 * var(--glow)))", boxShadow: "0 0 12px rgb(var(--c-red) / calc(0.25 * var(--glow)))" }}
            >
              <span aria-hidden className="absolute top-[-1px] left-[-1px] w-3 h-3" style={{ borderTop: "2px solid rgb(var(--c-red))", borderLeft: "2px solid rgb(var(--c-red))" }} />
              <p className="font-mono text-[0.85rem] tracking-[0.2em] text-[#e3264a] uppercase">
                {toast === "copied" ? "// EMAIL COPIED" : "// COPY UNAVAILABLE"}
              </p>
              <p className="font-ui font-semibold text-[1.2rem] text-white mt-1 select-all">{CONTACT_EMAIL}</p>
              <div className="flex items-center justify-between gap-4 mt-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono text-[0.8rem] tracking-[0.18em] uppercase text-[#c2a5ac] hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#b80f2e]"
                  style={{ textDecoration: "underline", textDecorationColor: "rgb(var(--c-red) / calc(0.35 * var(--glow)))" }}
                >
                  OPEN MAIL APP
                </a>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Dismiss"
                  className="font-mono text-[0.8rem] tracking-[0.18em] uppercase text-[#b3a3a7] hover:text-[#e3264a] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#b80f2e]"
                >
                  [ESC]
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>,
      document.body)}
    </>
  );
}
