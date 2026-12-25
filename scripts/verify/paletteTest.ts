import type { Page } from "@playwright/test";
import { BASE } from "./server";
import { type Failures, scrollToY } from "./helpers";

const CLOSE = 'button[aria-label="Close project details"]';
const DIALOG = '[role="dialog"][aria-label="JARVIS command palette"]';

// Chunk 8: ⌘K opens the palette from the splash, a project command scrolls
// into the HUD and opens its overlay, Escape closes without jumping home;
// every /projects/[slug] page renders with an h1.
export async function paletteTest(page: Page, fails: Failures) {
  await scrollToY(page, 0);
  await page.waitForTimeout(300);
  await page.keyboard.press("ControlOrMeta+k");
  if (!(await page.locator(DIALOG).isVisible().catch(() => false))) { fails.push("palette: ⌘K did not open"); return; }
  await page.keyboard.type("flexnet");
  await page.keyboard.press("Enter");
  try {
    await page.locator(CLOSE).waitFor({ state: "visible", timeout: 4000 });
    await page.locator(CLOSE).click();
    await page.locator(CLOSE).waitFor({ state: "detached", timeout: 3000 });
  } catch { fails.push("palette: 'flexnet' did not open the project overlay"); }
  const y = await page.evaluate(() => window.scrollY);
  await page.keyboard.press("ControlOrMeta+k");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  if (await page.locator(DIALOG).isVisible().catch(() => false)) fails.push("palette: Escape did not close");
  const y2 = await page.evaluate(() => window.scrollY);
  if (Math.abs(y2 - y) > 4) fails.push(`palette: Escape moved the page ${y} → ${y2}`);

  const slugs = ["jarvis", "studysync", "notion-planner", "query", "snip", "trafficop", "stellar-classification", "flexnet", "bin-sentinel", "coral"];
  for (const s of slugs) {
    const r = await page.request.get(`${BASE}/projects/${s}`);
    const html = await r.text();
    if (r.status() !== 200 || !/<h1[^>]*>/.test(html)) fails.push(`/projects/${s}: ${r.status()} or no h1`);
  }
  await scrollToY(page, 0);
}
