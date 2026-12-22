// Hero check: home vs the two healthcare heroes. Screenshots + metrics (H1 lines, first-screen fit, card/FAB overlap).
//   npm run build && npm run qa:serve (8090), then: node scripts/qa/hero.mjs
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090";
const SIZES = [[1440, 800], [1280, 720], [768, 1024], [390, 844]];
const PAGES = [["home", "/"], ["industry", "/industries/healthcare/"], ["hc-insights", "/solutions/hc-insights/"]];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = "docs/screenshots/healthcare/hero"; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
for (const [w, h] of SIZES) for (const [name, path] of PAGES) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 500 });
  const p = await ctx.newPage();
  await p.goto(BASE + path, { waitUntil: "load" }); await sleep(3000);
  const m = await p.evaluate(() => {
    const hero = document.querySelector("[data-hero]"); const h1 = hero.querySelector("h1,.hs-title");
    const cs = getComputedStyle(h1); const lh = parseFloat(cs.lineHeight);
    const r = hero.getBoundingClientRect(); const btns = [...hero.querySelectorAll("a.abtn,.hs-btn")].map((e) => e.getBoundingClientRect().bottom);
    const card = hero.querySelector(".hc-hero-card,.hc-hero-panel")?.getBoundingClientRect();
    const fab = document.querySelector(".fab-talk"); const f = fab && !fab.classList.contains("is-off") ? fab.getBoundingClientRect() : null;
    const ov = card && f ? !(f.right < card.left || f.left > card.right || f.bottom < card.top || f.top > card.bottom) : false;
    return { heroH: Math.round(r.height), heroTop: Math.round(r.top), h1Size: cs.fontSize, h1W: cs.fontWeight, h1Lines: Math.round(h1.getBoundingClientRect().height / lh), btnBottom: Math.round(Math.max(0, ...btns)), cardW: card && Math.round(card.width), fabVisible: !!f, fabOverlapsCard: ov, overflowX: document.documentElement.scrollWidth - innerWidth };
  });
  console.log(w, name, JSON.stringify(m));
  await p.screenshot({ path: `${out}/${w}-${name}.jpg`, type: "jpeg", quality: 80 });
  await ctx.close();
}
await b.close();
