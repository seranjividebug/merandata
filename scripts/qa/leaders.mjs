// "What leaders see" coverflow: screenshots of every slide, auto-play / pause / keyboard / arrows checks, one-screen fit, overflow.
//   npm run build && npm run qa:serve (8090), then: node scripts/qa/leaders.mjs   (SIZES="1536x730,390x844")
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090";
const SIZES = (process.env.SIZES || "1920x940,1536x730,1366x650,768x1024,390x844").split(",").map((s) => s.split("x").map(Number));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = "docs/screenshots/healthcare/leaders"; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
for (const [w, h] of SIZES) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 500 });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await p.goto(BASE + "/industries/healthcare/", { waitUntil: "load" }); await sleep(2500);
  const head = await p.evaluate(() => document.querySelector(".header")?.offsetHeight || 80);
  const toSection = async () => { await p.evaluate((hh) => { const s = document.querySelector(".hcl"); window.scrollTo(0, s.getBoundingClientRect().top + scrollY - hh); }, head); await sleep(900); };
  await toSection();
  const m = await p.evaluate(() => { const s = document.querySelector(".hcl"); const r = s.getBoundingClientRect(); const pn = s.querySelector(".hcl-slide.is-active .hcl-panel").getBoundingClientRect(); const cap = s.querySelector(".hcl-slide.is-active .hcl-cap").getBoundingClientRect(); return { secH: Math.round(r.height), below: Math.round(innerHeight - (document.querySelector(".header")?.offsetHeight || 80)), panel: [Math.round(pn.width), Math.round(pn.height)], capBottom: Math.round(cap.bottom - r.top), overflowX: document.documentElement.scrollWidth - innerWidth, texts: [...s.querySelectorAll(".hcl-cap h3")].map((e) => e.textContent) }; });
  console.log(w, JSON.stringify(m));
  if (w >= 1024) {
    // auto-play: advances by itself after ~5s
    const a0 = await p.evaluate(() => document.querySelector(".hcl-slide.is-active h3").textContent); await sleep(6200);
    const a1 = await p.evaluate(() => document.querySelector(".hcl-slide.is-active h3").textContent);
    console.log(w, "autoplay advanced:", a0 !== a1, `(${a0} -> ${a1})`);
    // hover pauses
    await p.mouse.move(w / 2, h / 2); await sleep(300); const h0 = await p.evaluate(() => document.querySelector(".hcl-slide.is-active h3").textContent); await sleep(6000);
    const h1 = await p.evaluate(() => document.querySelector(".hcl-slide.is-active h3").textContent); console.log(w, "hover pauses:", h0 === h1);
    await p.mouse.move(5, 5);
  }
  // each slide, via the pills (this also stops the auto-play)
  for (let i = 0; i < 4; i++) {
    await p.locator(".hcl-pill").nth(i).click(); await sleep(2600);
    await p.screenshot({ path: `${out}/${w}-slide${i + 1}.png` });
  }
  if (w >= 1024) { // keyboard + arrows
    await p.locator(".hcl-stage").focus(); await p.keyboard.press("ArrowRight"); await sleep(1000);
    const k = await p.evaluate(() => document.querySelector(".hcl-slide.is-active h3").textContent);
    await p.locator(".hcl-arrow[aria-label='Previous dashboard']").click(); await sleep(1000);
    const k2 = await p.evaluate(() => document.querySelector(".hcl-slide.is-active h3").textContent);
    console.log(w, "keyboard/arrows:", k, "|", k2);
  }
  console.log(w, "errors", errs.length ? errs : 0);
  await ctx.close();
}
await b.close();
