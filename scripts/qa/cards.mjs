// The four Problem cards: one screenshot per card (click the rail icon, wait for the visual to play) plus a contrast check
// of every text/visual colour on its card. Desktop uses a pinned stack; 390 uses the swipe rail.
//   npm run build && npm run qa:serve (8090), then: node scripts/qa/cards.mjs   (SIZES="1536x730,390x844")
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090";
const SIZES = (process.env.SIZES || "1536x730,1366x650,390x844").split(",").map((s) => s.split("x").map(Number));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = "docs/screenshots/healthcare/cards"; mkdirSync(out, { recursive: true });
const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const b = await chromium.launch({ channel: "chrome" });
for (const [w, h] of SIZES) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 500 });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(BASE + "/industries/healthcare/", { waitUntil: "load" }); await sleep(2500);
  await p.evaluate(() => { const s = document.querySelector("[data-problem]"); window.scrollTo(0, s.getBoundingClientRect().top + scrollY - (document.querySelector(".header")?.offsetHeight || 80)); });
  await sleep(1200);
  for (let i = 0; i < 4; i++) {
    await p.locator("[data-problem] [data-rail-btn]").nth(i).click(); await sleep(i === 1 || i === 3 ? 7000 : 4000);
    await p.screenshot({ path: `${out}/${w}-card${i + 1}.png` });
    if (w >= 1000 && i === 3) await p.screenshot({ path: `${out}/${w}-stack.png` });
  }
  const m = await p.evaluate(() => {
    const px = (s) => { const c = document.createElement("canvas").getContext("2d"); c.fillStyle = s; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); };
    return [...document.querySelectorAll("[data-pcard]")].map((c, i) => {
      const cs = getComputedStyle(c); const r = c.getBoundingClientRect(); const v = c.querySelector(".hc-pcard-viz svg").getBoundingClientRect();
      const col = (el, prop) => getComputedStyle(el)[prop];
      return { i: i + 1, bg: cs.backgroundColor, n: col(c.querySelector(".hc-pcard-n"), "color"), p: col(c.querySelector("p"), "color"), lbl: col(c.querySelector(".pv .lbl"), "fill"), card: [Math.round(r.width), Math.round(r.height)], viz: [Math.round(v.width), Math.round(v.height)], vizPct: [Math.round(v.width / r.width * 100), Math.round(v.height / r.height * 100)] };
    });
  });
  const rgb = async (s) => p.evaluate((s) => { const c = document.createElement("canvas").getContext("2d"); c.fillStyle = s; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); }, s);
  for (const c of m) {
    const bg = await rgb(c.bg); const f = async (s) => ratio(await rgb(s), bg).toFixed(1);
    console.log(w, "card", c.i, "card", c.card.join("x"), "viz", c.viz.join("x"), c.vizPct.join("%/") + "%", "contrast n/p/label:", await f(c.n), await f(c.p), await f(c.lbl));
  }
  console.log(w, "errors", errs.length ? errs : 0, "overflowX", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await ctx.close();
}
await b.close();
