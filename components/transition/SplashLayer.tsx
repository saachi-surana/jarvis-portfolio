"use client";

import { useCallback, useRef, useState } from "react";
import BootSequence from "@/components/effects/BootSequence";
import ScrollIndicator from "@/components/effects/ScrollIndicator";
import SplashIdentity from "@/components/layout/SplashIdentity";
import ThemeSwitch from "@/components/ui/ThemeSwitch";
import { useProfile } from "@/lib/profile";
import { remap } from "@/lib/transitionCurves";
import { useTransitionPose } from "@/lib/useTransitionPose";

// Fixed splash HTML over the canvas: boot overlay, OPERATOR_ID card, scroll
// cue and the swap flash. The card flies into the HUD's OPERATOR_ID panel
// ([data-operator-target]) as the transition plays; all of it follows scroll.
export default function SplashLayer() {
  const [booted, setBooted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);
  const me = useProfile();
  const cueRef = useRef<HTMLButtonElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);

  const onBoot = useCallback(() => {
    setBooted(true);
    document.documentElement.dataset.booted = "1";
    window.dispatchEvent(new Event("jarvis:booted"));
  }, []);

  useTransitionPose((ps, st) => {
    if (flashRef.current) flashRef.current.style.opacity = String(ps.flash);
    const cue = cueRef.current;
    if (cue) {
      // Stays up through the dive so nobody stops halfway; gone by the swap.
      const o = 1 - remap(st.p, 0.4, 0.54);
      cue.style.setProperty("--cue-o", o.toFixed(3));
      cue.style.setProperty("--cue-p", remap(st.p, 0, 0.54).toFixed(3));
      cue.dataset.moving = st.p > 0.03 ? "1" : "0";
      cue.style.visibility = o <= 0 ? "hidden" : "";
    }
    if (themeRef.current) { // hands over to the switch in the HUD's top bar
      const o = 1 - remap(st.p, 0.3, 0.5);
      themeRef.current.style.opacity = String(o);
      themeRef.current.style.visibility = o <= 0 ? "hidden" : "";
    }
    const card = cardRef.current;
    if (!card) return;
    const t = ps.card;
    if (t <= 0) {
      card.style.transform = "";
      card.style.opacity = "1";
      card.style.visibility = "visible";
      return;
    }
    // Target = the visible OPERATOR_ID panel in the HUD (pinned at the top of
    // the viewport during the transition, so its rect is stable).
    const target = Array.from(document.querySelectorAll<HTMLElement>("[data-operator-target]"))
      .find((el) => el.offsetParent !== null);
    card.style.transform = "";
    const from = card.getBoundingClientRect();
    const to = target?.getBoundingClientRect();
    if (!to || from.width === 0) {
      card.style.opacity = String(1 - t);
      return;
    }
    const sc = 1 + (to.width / from.width - 1) * t;
    const dx = (to.left - from.left) * t;
    const dy = (to.top - from.top) * t;
    card.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sc})`;
    card.style.opacity = String(t < 0.6 ? 1 : Math.max(0, 1 - (t - 0.6) / 0.32));
    card.style.visibility = t >= 1 ? "hidden" : "visible";
  });

  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      <div ref={flashRef} aria-hidden className="splash-flash absolute inset-0" style={{ opacity: 0 }} />
      <ScrollIndicator ref={cueRef} visible={booted} />
      {!me && booted && <div ref={themeRef} className="absolute top-2 right-3 sm:right-5"><ThemeSwitch label /></div>}
      <BootSequence onComplete={onBoot} />
      <SplashIdentity ref={cardRef} />
    </div>
  );
}
