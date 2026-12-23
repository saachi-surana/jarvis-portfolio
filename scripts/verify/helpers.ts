import type { Page } from "@playwright/test";

export type Failures = string[];

// Collects red console errors and page errors. Warnings (e.g. THREE.Clock
// deprecation) are allowed; WebGL-unavailable noise in headless WebKit is
// recorded separately as a note, not a failure.
export function watchConsole(page: Page, label: string, fails: Failures, notes: string[]) {
  // tsx/esbuild wraps named inner functions in __name(); define it in the page
  // so functions passed to page.evaluate can use local helpers.
  void page.addInitScript("window.__name = (f) => f;");
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (/WebGL|webgl|THREE\.WebGLRenderer|Error creating WebGL context/.test(text)) {
      notes.push(`${label}: WebGL console error (headless GPU): ${text.slice(0, 160)}`);
      return;
    }
    // Third-party fetches the verify run can't reach (offline weather/GitHub) are not page bugs.
    if (/Failed to load resource/.test(text) && /api\.open-meteo|api\.github/.test(text)) return;
    fails.push(`${label}: console error: ${text.slice(0, 300)}`);
  });
  page.on("pageerror", (err) => {
    const m = String(err.message);
    if (/WebGL|webgl/.test(m)) {
      notes.push(`${label}: WebGL page error (headless GPU): ${m.slice(0, 160)}`);
      return;
    }
    fails.push(`${label}: page error: ${m.slice(0, 300)}`);
  });
}

// Pixel distance the transition spans. The page publishes it on <html
// data-transition-end>; before Chunk 3 it falls back to one viewport.
export async function transitionEnd(page: Page): Promise<number> {
  return page.evaluate(() => {
    const v = Number(document.documentElement.dataset.transitionEnd);
    return v > 0 ? v : window.innerHeight;
  });
}

export async function waitForBoot(page: Page) {
  await page
    .waitForFunction(() => document.documentElement.dataset.booted === "1", null, { timeout: 7000 })
    .catch(() => page.waitForTimeout(5500));
  await page.waitForTimeout(400);
}

export async function overflowX(page: Page): Promise<number> {
  return page.evaluate(() => {
    const d = document.documentElement;
    return Math.max(d.scrollWidth - window.innerWidth, d.scrollWidth - d.clientWidth);
  });
}

export async function scrollY(page: Page): Promise<number> {
  return page.evaluate(() => Math.round(window.scrollY));
}

export async function scrollToY(page: Page, y: number) {
  await page.evaluate((top) => {
    const w = window as unknown as { __lenis?: { scrollTo: (y: number, o: object) => void } };
    if (w.__lenis) w.__lenis.scrollTo(top, { immediate: true });
    else window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
  }, y);
  await page.waitForTimeout(700);
}

export async function checkOverflow(page: Page, label: string, fails: Failures) {
  const o = await overflowX(page);
  if (o > 0) fails.push(`${label}: horizontal overflow ${o}px`);
}
