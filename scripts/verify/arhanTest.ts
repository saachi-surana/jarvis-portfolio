import type { Browser, Page } from "@playwright/test";
import { BASE } from "./server";
import { type Failures, watchConsole, checkOverflow, waitForBoot, transitionEnd, scrollToY } from "./helpers";
import type { Target } from "./shots";

// WCAG contrast of every visible text node on /arhan against the solid color
// behind it. Text needs 4.5:1, or 3:1 when large (24px, or 18.66px bold).
const CONTRAST = `(() => {
  const rgb = (s) => (s.match(/[\\d.]+/g) || []).map(Number);
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const bad = [];
  const walk = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const el = walk.currentNode.parentElement;
    if (!walk.currentNode.textContent.trim() || el.closest(".sr-only")) continue;
    const cs = getComputedStyle(el);
    let bg = [0, 0, 0];
    for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c.length === 3 || c[3] === 1) { bg = c.slice(0, 3); break; } }
    const a = lum(rgb(cs.color).slice(0, 3)), b = lum(bg);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const px = parseFloat(cs.fontSize), large = px >= 24 || (px >= 18.66 && Number(cs.fontWeight) >= 700);
    if (ratio < (large ? 3 : 4.5)) bad.push(el.textContent.trim().slice(0, 30) + " " + ratio.toFixed(2));
    if (px < 12.5) bad.push(el.textContent.trim().slice(0, 30) + " only " + px + "px");
  }
  return bad;
})()`;

const SECTIONS = ["Builds", "Experience", "Leadership and activities", "Awards", "Service", "Off-duty"];

async function checkPage(page: Page, name: string, fails: Failures) {
  if ((await page.title()) !== "Arhan Surana") fails.push(`${name}: /arhan title is "${await page.title()}"`);
  const heads = await page.locator("main h2").allInnerTexts();
  const order = heads.map((h) => h.toLowerCase()).filter((h) => h !== "photography");
  if (order.join() !== SECTIONS.map((s) => s.toLowerCase()).join()) fails.push(`${name}: /arhan sections: ${heads.join(", ")}`);
  for (const b of await page.evaluate(CONTRAST) as string[]) fails.push(`${name}: /arhan contrast or size: ${b}`);
  await checkOverflow(page, `${name} /arhan`, fails);
  // No contact details, no main-site chrome, no empty image frames.
  const text = await page.locator("body").innerText();
  if (/@|mailto|instagram|linkedin|\d{3}[-.\s]\d{3}[-.\s]\d{4}/i.test(text)) fails.push(`${name}: /arhan shows something like contact info`);
  if (await page.locator('a[href^="mailto:"], a[href^="tel:"], #hud, .scene-layer').count()) fails.push(`${name}: /arhan has contact links or main-site parts`);
  const small = await page.locator(".a-index a").evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().height < 44).length);
  if (small) fails.push(`${name}: ${small} index links under 44px tall`);
}

export async function arhanShots(browser: Browser, t: Target, dir: string, fails: Failures, notes: string[]) {
  const ctx = await browser.newContext(t.options);
  const page = await ctx.newPage();
  watchConsole(page, `${t.name}-arhan`, fails, notes);
  await page.goto(`${BASE}/arhan`, { waitUntil: "load" });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${dir}/${t.name}-arhan-top.png` });
  await checkPage(page, t.name, fails);
  // Down, back up, and the counter lands on its final value.
  await page.locator("[data-hours]").scrollIntoViewIfNeeded();
  await page.waitForTimeout(2300);
  const hours = await page.locator("[data-hours]").innerText();
  if (hours !== "1,100+") fails.push(`${t.name}: hours counter ended at ${hours}`);
  // Load every lazy image before the full-page shot.
  await page.evaluate("(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } })()");
  await page.waitForTimeout(700);
  const broken = await page.locator("main img").evaluateAll((els) => els.filter((e) => !(e as HTMLImageElement).naturalWidth).length);
  if (broken) fails.push(`${t.name}: ${broken} broken images on /arhan`);
  await page.evaluate("scrollTo(0, 0)");
  await page.waitForTimeout(300);
  if ((await page.evaluate("scrollY")) !== 0) fails.push(`${t.name}: /arhan did not scroll back to the top`);
  await page.screenshot({ path: `${dir}/${t.name}-arhan-full.png`, fullPage: true });
  await ctx.close();
}

export async function arhanReducedMotion(browser: Browser, t: Target, fails: Failures, notes: string[]) {
  const ctx = await browser.newContext({ ...t.options, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  watchConsole(page, `${t.name}-arhan-rm`, fails, notes);
  await page.goto(`${BASE}/arhan`, { waitUntil: "load" });
  await page.waitForTimeout(300);
  if ((await page.locator("[data-hours]").innerText()) !== "1,100+") fails.push(`${t.name}: counter is not static under reduced motion`);
  const moving = await page.evaluate("document.getAnimations().filter((a) => a.effect.target.closest('.arhan')).length");
  if (moving) fails.push(`${t.name}: ${moving} animations still run on /arhan under reduced motion`);
  await ctx.close();
}

// Main page → /arhan: every chat phrase answers with a working link, and ⌘K goes there.
export async function arhanLinks(page: Page, fails: Failures) {
  await scrollToY(page, await transitionEnd(page));
  const input = page.locator(".chat-section input");
  const links = page.locator('.chat-section a[href="/arhan"]');
  for (const [i, phrase] of Array.from(["arhan", "who is arhan", "brother", "saachi's brother"].entries())) {
    await page.waitForFunction("!document.querySelector('.chat-section input').disabled", null, { timeout: 30000 });
    await input.fill(phrase);
    await input.press("Enter");
    await links.nth(i).waitFor({ timeout: 9000 }).catch(() => fails.push(`chat: "${phrase}" gave no /arhan link`));
  }
  await links.last().click();
  await page.waitForURL("**/arhan", { timeout: 8000 }).catch(() => fails.push("chat: the /arhan link did not open his page"));
  await page.goto(`${BASE}/`);
  await waitForBoot(page);
  await page.keyboard.press("ControlOrMeta+k");
  await page.keyboard.type("arhan");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/arhan", { timeout: 8000 }).catch(() => fails.push("palette: 'arhan' did not open his page"));
  if ((await page.title()) !== "Arhan Surana") fails.push("palette: title did not change to Arhan Surana");
  await page.goBack();
  await waitForBoot(page);
  await page.keyboard.press("End");
  await page.waitForTimeout(800);
  if ((await page.evaluate("scrollY") as number) < 200) fails.push("back from /arhan: main page does not scroll");
}
