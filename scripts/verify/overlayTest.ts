import type { Page } from "@playwright/test";
import { type Failures, transitionEnd, scrollToY } from "./helpers";

const ROW = 'button[aria-label^="Open "][aria-label$="project details"]';
const CLOSE = 'button[aria-label="Close project details"]';

// Close button top relative to what the user sees (the visual viewport).
async function closeTop(page: Page): Promise<number> {
  return page.evaluate(() => {
    const b = document.querySelector('button[aria-label="Close project details"]');
    return b ? Math.round(b.getBoundingClientRect().top) : -999;
  });
}

async function open(page: Page) {
  const row = page.locator(ROW).first();
  await row.scrollIntoViewIfNeeded();
  await row.tap().catch(() => row.click());
  await page.locator(CLOSE).waitFor({ state: "visible", timeout: 4000 });
  await page.waitForTimeout(600);
}

// Mobile: open an overlay, close it with the sticky top button; open again,
// close it with history back. The page must stay on "/" both times.
export async function overlayTest(page: Page, label: string, dir: string, fails: Failures) {
  await scrollToY(page, await transitionEnd(page));
  try {
    await open(page);
    const y1 = await closeTop(page);
    if (y1 < 0 || y1 > 80) fails.push(`${label}: close button not at top (y=${y1})`);
    await page.screenshot({ path: `${dir}/${label}-overlay-open.png` });
    // Scroll the panel: the close button must stay put (sticky).
    await page.evaluate(() => {
      const el = document.querySelector('button[aria-label="Close project details"]')?.closest(".overflow-y-auto");
      el?.scrollBy(0, 400);
    });
    await page.waitForTimeout(200);
    const y2 = await closeTop(page);
    if (y2 < 0 || y2 > 80) fails.push(`${label}: close button not sticky (y=${y2})`);
    await page.locator(CLOSE).tap().catch(() => page.locator(CLOSE).click());
    await page.locator(CLOSE).waitFor({ state: "detached", timeout: 3000 });

    await open(page);
    await page.goBack();
    await page.locator(CLOSE).waitFor({ state: "detached", timeout: 3000 });
    if (new URL(page.url()).pathname !== "/") fails.push(`${label}: history back left "/" (${page.url()})`);
  } catch (e) {
    fails.push(`${label}: overlay test failed: ${String(e).slice(0, 200)}`);
  }
}
