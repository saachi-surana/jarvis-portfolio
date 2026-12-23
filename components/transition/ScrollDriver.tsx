"use client";

import { useEffect } from "react";
import { captureUtm } from "@/lib/utm";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { scrollStore, clamp01, scrollToHud } from "@/lib/scrollProgress";
import { installKeyboardScroll } from "@/lib/keyboardScroll";

// Maps scroll position to the transition store. Desktop (fine pointer, no
// reduced motion) gets Lenis smoothing, synced to ScrollTrigger through the
// GSAP ticker. Phones use native scroll. Nothing here cancels or redirects
// scrolling; the page always scrolls both ways.
export default function ScrollDriver() {
  useEffect(() => {
    captureUtm();
    gsap.registerPlugin(ScrollTrigger);
    const html = document.documentElement;
    const spacer = document.getElementById("transition-spacer");
    const hudEl = document.getElementById("hud");
    if (!spacer || !hudEl) return;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce;
    let lenis: Lenis | null = null;
    const raf = (t: number) => lenis?.raf(t * 1000);
    if (desktop) {
      lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.9 });
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    // HUD progress is computed directly (no trigger), so HUD height changes
    // never cause a ScrollTrigger refresh (refresh restores scroll position,
    // which would fight the user's scrolling).
    const hudProgress = () => {
      const span = hudEl.offsetHeight - window.innerHeight;
      return span > 0 ? clamp01((window.scrollY - hudEl.offsetTop) / span) : 1;
    };
    const write = (partial: Partial<{ p: number; vel: number }>) => {
      const st = scrollStore.getState();
      const next = { ...st, ...partial, hud: hudProgress(), s: window.scrollY, d: spacer.offsetHeight };
      if (next.p !== st.p || next.hud !== st.hud || next.vel !== st.vel || next.s !== st.s || next.d !== st.d) {
        scrollStore.setState(next);
      }
      html.dataset.progress = next.p.toFixed(3);
      html.dataset.transitionEnd = String(next.d);
    };

    const intro = ScrollTrigger.create({
      trigger: spacer,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => write({ p: clamp01(self.progress), vel: self.getVelocity() / 60 }),
      onRefresh: (self) => write({ p: clamp01(self.progress) }),
    });
    const onScroll = () => { if (window.scrollY > spacer.offsetHeight) write({ p: 1 }); };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Velocity decays to 0 when scrolling stops.
    const decay = () => {
      const v = scrollStore.getState().vel;
      if (Math.abs(v) > 0.01) scrollStore.setState({ vel: v * 0.9 });
    };
    gsap.ticker.add(decay);

    // Keyboard users tabbing into the HUD during the splash jump to it.
    const onFocus = () => { if (scrollStore.getState().p < 1) scrollToHud(false); };
    hudEl.addEventListener("focusin", onFocus);

    const removeKeys = installKeyboardScroll(() => lenis);
    write({ p: clamp01(window.scrollY / Math.max(1, spacer.offsetHeight)) });

    return () => {
      intro.kill();
      removeKeys();
      window.removeEventListener("scroll", onScroll);
      hudEl.removeEventListener("focusin", onFocus);
      gsap.ticker.remove(decay);
      gsap.ticker.remove(raf);
      lenis?.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);
  return null;
}
