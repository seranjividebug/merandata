// Case reel (Proven outcomes): screenshots of every case at 1440 and 390, overflow and console errors.   node scripts/qa/reel.mjs
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090", out = "docs/screenshots/healthcare/reel"; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
for (const path of ["/industries/healthcare/", "/solutions/hc-insights/"]) for (const w of [1440, 390]) {
  const c = await b.newContext({ viewport: { width: w, height: w > 500 ? 1400 : 1500 }, isMobile: w < 500, hasTouch: w < 500 });
  const p = await c.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && errs.push(m.text()));
  await p.goto(BASE + path, { waitUntil: "networkidle" });
  await p.evaluate(() => document.querySelector(".hc-reel").scrollIntoView()); await p.waitForSelector(".hc-reel.is-reel", { timeout: 15000 }); await p.waitForTimeout(500);
  const tag = (path.includes("hc-insights") ? "hci" : "ind") + "-" + w;
  for (let i = 0; i < 5; i++) {
    if (i) await p.click(`.hc-film li:nth-child(${i + 1}) button`);
    await p.waitForTimeout(4200);
    const r = await p.evaluate(() => { const bb = document.querySelector(".hc-reel").getBoundingClientRect(); return { x: 0, y: bb.top + scrollY, width: innerWidth, height: bb.height }; });
    if (path.includes("healthcare/") && (w === 1440 ? true : i < 3)) await p.screenshot({ fullPage: true, clip: r, path: `${out}/${tag}-case${i + 1}.jpg`, type: "jpeg", quality: 82 });
  }
  console.log(tag, "overflowX", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), "errors", errs.length, errs.slice(0, 2));
  await c.close();
}
await b.close();
