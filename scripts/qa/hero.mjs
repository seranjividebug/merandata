// Hero check: the two healthcare heroes next to the home and /qlik heroes. Screenshots + metrics
// (hero height vs the screen below the header, visual box vs the container's right edge, overflow).
//   npm run build && npm run qa:serve (8090), then: node scripts/qa/hero.mjs   (SIZES="1536x730,390x844" to change)
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090";
const SIZES = (process.env.SIZES || "1920x940,1536x730,1366x650,768x1024,390x844").split(",").map((s) => s.split("x").map(Number));
const PAGES = [["home", "/"], ["qlik", "/qlik/"], ["industry", "/industries/healthcare/"], ["hc-insights", "/solutions/hc-insights/"]];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = "docs/screenshots/healthcare/hero"; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
for (const [w, h] of SIZES) for (const [name, path] of PAGES) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 500 });
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(BASE + path, { waitUntil: "load" }); await sleep(2500);
  const m = await p.evaluate(() => {
    const hero = document.querySelector("[data-hero]"); const h1 = hero.querySelector("h1,.hs-title");
    const head = document.querySelector(".header")?.getBoundingClientRect().height || 0;
    const r = hero.getBoundingClientRect();
    const vis = hero.querySelector(".hcv"); const v = vis && vis.getBoundingClientRect();
    const parts = vis ? [...vis.querySelectorAll(".hcv-hub,.hcv-card,.hcv-panel")].map((e) => e.getBoundingClientRect()) : [];
    const wrap = hero.querySelector(".wrap").getBoundingClientRect();
    const btns = [...hero.querySelectorAll("a.abtn")].map((e) => e.getBoundingClientRect().bottom);
    return {
      heroH: Math.round(r.height), below: Math.round(innerHeight - head), h1Lines: Math.round(h1.getBoundingClientRect().height / parseFloat(getComputedStyle(h1).lineHeight)),
      btnBottom: Math.round(Math.max(0, ...btns)), visW: v && Math.round(v.width), visRightGap: v && Math.round(innerWidth - v.right), wrapRight: Math.round(innerWidth - wrap.right),
      partsInside: parts.every((q) => v && q.left >= v.left - 8 && q.right <= v.right + 8 && q.top >= v.top - 8 && q.bottom <= v.bottom + 8),
      overflowX: document.documentElement.scrollWidth - innerWidth,
    };
  });
  console.log(w, name, JSON.stringify(m), errs.length ? "ERR " + errs.join("|") : "");
  await p.screenshot({ path: `${out}/${w}-${name}.png` });
  await ctx.close();
}
await b.close();
