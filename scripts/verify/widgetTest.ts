import type { Page } from "@playwright/test";
import { BASE } from "./server";
import { type Failures, transitionEnd, scrollToY } from "./helpers";

const ROWS = 'button[aria-label^="Open "][aria-label$="project details"]';

// Chunk 6: dial filters narrow the project list and toggle back; the cached
// data routes answer (ok:false is only a note: upstream may be offline).
export async function widgetTest(page: Page, fails: Failures, notes: string[]) {
  for (const path of ["/api/weather", "/api/github"]) {
    const r = await page.request.get(`${BASE}${path}`);
    const j = await r.json().catch(() => ({}));
    if (r.status() !== 200) fails.push(`${path}: HTTP ${r.status()}`);
    else if (!j.ok) notes.push(`${path}: upstream unavailable, HUD defaults shown`);
  }
  await scrollToY(page, await transitionEnd(page));
  // Real numbers only: the uplink panel shows a measured ping.
  const uplink = page.locator('[data-section="network"]');
  await uplink.getByText(/^\d+ ms$/).waitFor({ timeout: 6000 }).catch(() => fails.push("uplink: no measured ping"));
  if (/783|BANDWIDTH/.test(await uplink.innerText())) fails.push("uplink: made-up numbers are back");
  const all = await page.locator(ROWS).count();
  const dial = page.locator('button[aria-label="Filter projects: ML / AI"]');
  await dial.click();
  await page.waitForTimeout(300);
  const ml = await page.locator(ROWS).count();
  if (!(ml > 0 && ml < all)) fails.push(`dial filter: ML/AI shows ${ml} of ${all} projects`);
  if ((await dial.getAttribute("aria-pressed")) !== "true") fails.push("dial filter: aria-pressed not set");
  await dial.click();
  await page.waitForTimeout(300);
  if ((await page.locator(ROWS).count()) !== all) fails.push("dial filter: second click did not clear");
}
