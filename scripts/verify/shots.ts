import type { Browser, BrowserContextOptions } from "@playwright/test";
import { BASE } from "./server";
import {
  type Failures, watchConsole, transitionEnd, waitForBoot, scrollToY, checkOverflow,
} from "./helpers";

export interface Target {
  name: string;
  options: BrowserContextOptions;
}

// Screenshots at 0/25/50/75/100% of the transition, then the HUD (scrolled a
// little past the transition) and an open project overlay.
export async function takeShots(
  browser: Browser, t: Target, dir: string, fails: Failures, notes: string[], query = "",
) {
  const ctx = await browser.newContext(t.options);
  const page = await ctx.newPage();
  watchConsole(page, t.name, fails, notes);
  await page.goto(`${BASE}/${query}`, { waitUntil: "load" });
  await page.waitForTimeout(2800);
  await page.screenshot({ path: `${dir}/${t.name}-boot.png` });
  await waitForBoot(page);

  const gl = await page.evaluate(() => {
    const c = document.querySelector("canvas");
    if (!c) return "no-canvas";
    const g = (c as HTMLCanvasElement).getContext("webgl2") ?? (c as HTMLCanvasElement).getContext("webgl");
    return g ? "ok" : "no-context";
  });
  if (gl !== "ok") notes.push(`${t.name}${query}: WebGL ${gl} (layout checked only)`);

  const end = await transitionEnd(page);
  for (const pct of [0, 25, 50, 75, 100]) {
    await scrollToY(page, Math.round((end * pct) / 100));
    await page.screenshot({ path: `${dir}/${t.name}-t${pct}.png` });
    await checkOverflow(page, `${t.name} t${pct}`, fails);
  }

  // HUD: the full page below the transition.
  await scrollToY(page, end);
  await page.screenshot({ path: `${dir}/${t.name}-hud.png`, fullPage: false });

  const row = page.locator('button[aria-label^="Open "][aria-label$="project details"]').first();
  try {
    await row.scrollIntoViewIfNeeded({ timeout: 4000 });
    await row.click({ timeout: 4000 });
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${dir}/${t.name}-overlay.png` });
  } catch (e) {
    fails.push(`${t.name}: could not open a project overlay (${String(e).slice(0, 120)})`);
  }
  await ctx.close();
}

// Reduced motion: the page should resolve straight to readable content.
export async function reducedMotion(
  browser: Browser, t: Target, dir: string, fails: Failures, notes: string[],
) {
  const ctx = await browser.newContext({ ...t.options, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  watchConsole(page, `${t.name}-rm`, fails, notes);
  await page.goto(`${BASE}/`, { waitUntil: "load" });
  await waitForBoot(page);
  await page.screenshot({ path: `${dir}/${t.name}-reduced-top.png` });
  const nameVisible = await page.getByText("Saachi", { exact: false }).first().isVisible();
  if (!nameVisible) fails.push(`${t.name}: reduced motion — name not visible at top`);
  const end = await transitionEnd(page);
  await scrollToY(page, end);
  await page.screenshot({ path: `${dir}/${t.name}-reduced-hud.png` });
  const projectsVisible = await page.getByText("// ACTIVE_PROJECTS").first().isVisible();
  if (!projectsVisible) fails.push(`${t.name}: reduced motion — projects panel not visible in HUD`);
  await ctx.close();
}
