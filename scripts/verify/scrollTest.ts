import type { Page } from "@playwright/test";
import { type Failures, transitionEnd, scrollY, overflowX } from "./helpers";

type Mode = "wheel-fast" | "wheel-slow" | "keyboard" | "touch";

async function step(page: Page, mode: Mode, dir: 1 | -1) {
  if (mode === "wheel-fast") await page.mouse.wheel(0, 420 * dir);
  else if (mode === "wheel-slow") await page.mouse.wheel(0, 60 * dir);
  else if (mode === "keyboard") await page.keyboard.press(dir > 0 ? "PageDown" : "PageUp");
  else await touchSwipe(page, dir);
  await page.waitForTimeout(mode === "wheel-slow" ? 40 : 120);
}

// Playwright has no native touch scrolling. A synthetic touch sequence checks
// no handler cancels touchmove (scroll trap), then the page is scrolled by the
// swipe distance, which is what a non-trapping page would do.
async function touchSwipe(page: Page, dir: 1 | -1) {
  const prevented = await page.evaluate((d) => {
    const x = innerWidth / 2;
    const y0 = innerHeight * (d > 0 ? 0.7 : 0.3);
    const y1 = innerHeight * (d > 0 ? 0.3 : 0.7);
    const target = document.elementFromPoint(x, y0) ?? document.body;
    // WebKit has no Touch constructor outside real touch devices, so build
    // plain events carrying a touches list with the fields handlers read.
    const ev = (type: string, y: number | null) => {
      const e = new Event(type, { bubbles: true, cancelable: true });
      const list = y === null ? [] : [{ identifier: 1, target, clientX: x, clientY: y }];
      Object.defineProperty(e, "touches", { value: list });
      Object.defineProperty(e, "changedTouches", { value: list });
      return e;
    };
    target.dispatchEvent(ev("touchstart", y0));
    const mv = ev("touchmove", y1);
    target.dispatchEvent(mv);
    target.dispatchEvent(ev("touchend", null));
    if (!mv.defaultPrevented) window.scrollBy(0, (y0 - y1));
    return mv.defaultPrevented;
  }, dir);
  if (prevented) throw new Error("touchmove was preventDefault-ed (scroll trap)");
}

// Scroll from the top through the transition and back to the top. Asserts the
// page reaches the end, returns to y=0 with the splash showing, never
// overflows horizontally, and never stops moving before a boundary.
export async function scrollCycle(page: Page, mode: Mode, label: string, fails: Failures) {
  const end = await transitionEnd(page);
  const maxSteps = mode === "wheel-slow" ? 400 : 120;
  for (const dir of [1, -1] as const) {
    let stuck = 0;
    let last = await scrollY(page);
    for (let i = 0; i < maxSteps; i++) {
      try {
        await step(page, mode, dir);
      } catch (e) {
        fails.push(`${label} ${mode}: ${String(e).slice(0, 140)}`);
        return;
      }
      const y = await scrollY(page);
      const o = await overflowX(page);
      if (o > 0) fails.push(`${label} ${mode}: overflow ${o}px at y=${y}`);
      if (dir > 0 && y >= end) break;
      if (dir < 0 && y <= 0) break;
      stuck = y === last ? stuck + 1 : 0;
      last = y;
      if (stuck >= 8) {
        fails.push(`${label} ${mode}: stuck at y=${y} going ${dir > 0 ? "down" : "up"} (end=${end})`);
        return;
      }
    }
  }
  await page.waitForTimeout(800);
  const y = await scrollY(page);
  if (y > 2) fails.push(`${label} ${mode}: did not return to top (y=${y})`);
  const splash = await page.evaluate(() => {
    const p = Number(document.documentElement.dataset.progress ?? "0");
    return p <= 0.01;
  });
  if (!splash) fails.push(`${label} ${mode}: transition progress not back at 0 on the splash`);
}
