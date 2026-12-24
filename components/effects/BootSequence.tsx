"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useBootSequence } from "./useBootSequence";
import { BOOT_TITLE_CLASS } from "./bootTitle";

interface BootSequenceProps {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const { phase, line1, line2, showTitle, visible } = useBootSequence(onComplete);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="boot-overlay fixed inset-x-0 top-0 z-50 flex flex-col items-center justify-center bg-black select-none px-5"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgb(var(--c-red) / calc(0.055 * var(--glow))) 0%, transparent 70%)" }} />

          <AnimatePresence>
            {showTitle && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 0.25, 0.9, 0.5, 1],
                  textShadow: [
                    "0 0 0px transparent", "0 0 30px rgb(var(--c-red) / calc(0.6 * var(--glow)))",
                    "0 0 6px rgb(var(--c-red) / calc(0.3 * var(--glow)))", "0 0 24px rgb(var(--c-red) / calc(0.5 * var(--glow)))",
                    "0 0 10px rgb(var(--c-red) / calc(0.3 * var(--glow)))", "0 0 20px rgb(var(--c-red) / calc(0.45 * var(--glow)))",
                  ],
                }}
                transition={{ duration: 0.75, times: [0, 0.12, 0.3, 0.52, 0.72, 1], ease: "linear" }}
                className={`${BOOT_TITLE_CLASS} text-[#e3264a]`}
              >
                J.A.R.V.I.S
              </motion.div>
            )}
          </AnimatePresence>

          {showTitle && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 0.5, duration: 0.6 }}
              className="font-mono text-[0.85rem] tracking-[0.28em] text-[#c2a5ac] uppercase mt-3 px-4 text-center">
              JUST A RATHER VERY INTELLIGENT SYSTEM
            </motion.p>
          )}

          {showTitle && (
            <motion.div initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 0.25 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-8 mb-8 origin-left"
              style={{ width: "min(320px, 60vw)", height: "1px", background: "rgb(var(--c-red))" }} />
          )}

          <div className="flex flex-col items-center gap-2 text-center">
            <div className="h-5 flex items-center">
              {(phase === "typing1" || phase === "typing2" || phase === "fade") && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: phase === "typing1" ? 1 : 0.4 }}
                  transition={{ duration: 0.2 }}
                  className="font-mono text-[0.9rem] tracking-[0.18em] text-[#c2a5ac] uppercase">
                  {line1}{phase === "typing1" && <span className="animate-pulse text-[#e3264a]">_</span>}
                </motion.p>
              )}
            </div>
            <div className="h-5 flex items-center">
              {(phase === "typing2" || phase === "fade") && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }}
                  className="font-mono text-[0.9rem] tracking-[0.18em] text-[#e3264a] uppercase">
                  {line2}{phase === "typing2" && <span className="animate-pulse text-[#e3264a]">_</span>}
                </motion.p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
