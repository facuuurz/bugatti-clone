// Captures clone screenshots for visual QA. Usage: node scripts/qa-shots.mjs
import { chromium } from "playwright";

const URL = process.env.QA_URL || "http://localhost:3100/";
const OUT = "qa";
import { mkdir } from "node:fs/promises";
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ headless: true });

async function shoot(label, width, height, steps) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle" }).catch(() => {});
  await page.waitForTimeout(1500);
  // force-reveal everything + pause videos at a frame for stable shots
  await page.addStyleTag({ content: ".reveal{opacity:1!important;filter:none!important;transform:none!important}" });
  for (const [name, y] of steps) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${OUT}/${label}-${name}.jpg`, quality: 88, type: "jpeg" });
    console.log(`shot ${label}-${name} @${y}`);
  }
  await ctx.close();
}

await shoot("desk", 1440, 900, [
  ["01hero", 0],
  ["02solitaire", 900],
  ["03maison", 1900],
  ["04quote", 2450],
  ["05models", 3100],
  ["06models2", 4000],
  ["07surmesure", 5200],
  ["08live", 6300],
  ["09footer", 99999],
]);

await shoot("mob", 390, 844, [
  ["01hero", 0],
  ["02maison", 1400],
  ["03models", 2600],
  ["04footer", 99999],
]);

await browser.close();
console.log("QA shots done.");
