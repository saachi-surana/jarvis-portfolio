import type { Browser } from "@playwright/test";
import { BASE } from "./server";
import { type Failures, watchConsole, checkOverflow, waitForBoot, transitionEnd, scrollToY } from "./helpers";
import { CONTRAST } from "./arhanTest";

const BRACKET = "getComputedStyle(document.querySelector('.splash-id span')).borderTopColor";
const RED = "rgb(220, 21, 56)", ARHAN = "rgb(184, 15, 46)", BLUE = "rgb(26, 240, 255)";

// Red / blue switch: starts red, switches both ways, is remembered (and set
// before first paint), fits small phones, and never reaches /arhan.
export async function themeTest(browser: Browser, dir: string, fails: Failures, notes: string[]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  watchConsole(page, "theme", fails, notes);
  await page.goto(`${BASE}/`);
  await waitForBoot(page);
  const expect = async (want: string, when: string) => {
    await page.waitForTimeout(900);
    const got = await page.evaluate(BRACKET);
    if (got !== want) fails.push(`theme ${when}: accent is ${got}, wanted ${want}`);
  };
  await expect(RED, "on first visit");
  await page.locator(".theme-switch").first().click();
  await expect(BLUE, "after switching");
  await page.screenshot({ path: `${dir}/theme-blue-splash.png` });
  await scrollToY(page, (await transitionEnd(page)) + 2);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${dir}/theme-blue-hud.png` });
  for (const b of await page.evaluate(CONTRAST) as string[]) notes.push(`blue contrast or size: ${b}`);
  // Nothing sits on the reactor; the profile opens from the name card and
  // Escape closes only the profile.
  if (await page.locator("[data-reactor-slot] button").count()) fails.push("HUD: a button covers the reactor");
  await page.locator("button:visible", { hasText: "View profile" }).first().click();
  const profile = page.getByText("// OPERATOR_PROFILE");
  await profile.waitFor({ timeout: 3000 }).catch(() => fails.push("profile: did not open from the name card"));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(1800);
  if (await profile.count()) fails.push("profile: Escape did not close it");
  if ((await page.evaluate("scrollY") as number) < 200) fails.push("profile: Escape also jumped to the start");
  await page.goto(`${BASE}/arhan`);
  if (await page.locator(".theme-switch").count()) fails.push("theme: /arhan has the switch");
  if ((await page.evaluate(BRACKET)) !== ARHAN) fails.push("theme: /arhan changed color");
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(`${BASE}/`, { waitUntil: "commit" });
  await page.waitForSelector(".splash-id", { state: "attached" });
  if ((await page.evaluate("document.documentElement.dataset.theme")) !== "blue") fails.push("theme: not applied before the page loads");
  await waitForBoot(page);
  await scrollToY(page, (await transitionEnd(page)) + 2);
  await page.waitForTimeout(700);
  await checkOverflow(page, "theme 320px", fails);
  for (const width of [320, 350, 360, 375, 390, 393]) {
    await page.setViewportSize({ width, height: 640 });
    await page.waitForTimeout(300);
    const clash = await page.evaluate(`(() => {
      const items = [...document.querySelectorAll("header button, header .font-display")].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0).sort((a, b) => a.left - b.left);
      return items.some((r, i) => r.right > innerWidth || (i > 0 && r.left < items[i - 1].right - 1));
    })()`);
    if (clash) fails.push(`theme: top bar items overlap at ${width}px`);
  }
  await page.setViewportSize({ width: 320, height: 640 });
  await page.screenshot({ path: `${dir}/theme-blue-320.png` });
  await page.locator("header .theme-switch").click();
  await expect(RED, "after switching back");
  await ctx.close();
}
