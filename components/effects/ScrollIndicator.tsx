"use client";

import { forwardRef } from "react";
import { useProfile } from "@/lib/profile";
import { scrollToHud } from "@/lib/scrollProgress";

// Splash call to action. A docked HUD plate: ≥640px at the bottom center under
// the reactor, phones at the bottom right beside the name. Clicking or tapping
// it plays the whole transition. SplashLayer writes --cue-p (0..1, the charge
// line) and data-moving (swaps the text once scrolling starts).
const ScrollIndicator = forwardRef<HTMLButtonElement, { visible: boolean }>(
  function ScrollIndicator({ visible }, ref) {
    const cue = useProfile()?.cue;
    return (
      <button
        ref={ref}
        type="button"
        onClick={() => scrollToHud(true, 2.6)}
        className="scroll-cue"
        data-visible={visible ? "1" : "0"}
        tabIndex={visible ? 0 : -1}
        aria-label={cue?.label ?? "Scroll down to enter the portfolio"}
      >
        <span className="scroll-cue-idle">
          {cue?.idle ?? <>Scroll<span className="hidden sm:inline"> to enter</span></>}
        </span>
        <span className="scroll-cue-moving" aria-hidden>
          Keep<span className="hidden sm:inline"> scrolling</span>
          <span className="sm:hidden"> going</span>
        </span>
        <span className="scroll-cue-chevrons" aria-hidden>
          <i /><i /><i />
        </span>
        <span className="scroll-cue-charge" aria-hidden />
      </button>
    );
  },
);

export default ScrollIndicator;
