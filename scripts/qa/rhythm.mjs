// Full-page screenshots of both healthcare pages (reduced motion = static layout, every section visible)
// plus a pinned-problem stage shot.   node scripts/qa/rhythm.mjs
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090", out = "docs/screenshots/healthcare/rhythm"; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
for (const [name, path] of [["industry", "/industries/healthcare/"], ["hc-insights", "/solutions/hc-insights/"]])
  for (const w of [1440, 390]) {
    const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce", isMobile: w < 500, hasTouch: w < 500 });
    const p = await c.newPage(); await p.goto(BASE + path, { waitUntil: "networkidle" });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${out}/${name}-${w}.jpg`, fullPage: true, type: "jpeg", quality: 70 });
    console.log(name, w, "overflowX", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
    await c.close();
  }
await b.close();
