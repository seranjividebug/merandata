// "The problem" section check: stacked cards at several scroll depths (1440), swipe rail (390), overflow, console errors,
// statement text present in the prerendered HTML, and an optional scroll recording.   node scripts/qa/problem.mjs [video]
import { chromium } from "playwright-core";
import { mkdirSync, renameSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090", PATH = "/industries/healthcare/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = "docs/screenshots/healthcare/problem"; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
const html = await (await fetch(BASE + PATH)).text();
for (const t of ["Data sits in separate EHR, pharmacy and finance systems.", "Reporting depends on manual effort and a few experts.", "Every location reports in its own way.", "Regulatory reports such as 340B and FPAR take days to prepare.", "better way to see it all."])
  console.log("prerendered:", html.includes(t) ? "yes" : "NO", "-", t);

async function run(w, h, fn, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 500, ...opts });
  const p = await ctx.newPage(); const errs = [];
  p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  await p.goto(BASE + PATH, { waitUntil: "load" }); await sleep(3000);
  await fn(p); 
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(w, "overflowX", ov, "errors", errs.length ? errs : 0);
  await ctx.close(); return p;
}
if (process.argv[2] === "video") {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: out, size: { width: 1280, height: 720 } } });
  const p = await ctx.newPage(); await p.goto(BASE + PATH, { waitUntil: "load" }); await sleep(3000);
  const top = await p.evaluate(() => document.querySelector("[data-problem]").getBoundingClientRect().top + scrollY);
  await p.evaluate((t) => window.scrollTo(0, t - 700), top); await sleep(800);
  await p.mouse.move(640, 400);
  for (let i = 0; i < 110; i++) { await p.mouse.wheel(0, 60); await sleep(45); }
  await sleep(1500); await ctx.close();
  console.log("video saved in", out); await b.close(); process.exit(0);
}
await run(1440, 900, async (p) => {
  const info = await p.evaluate(() => { const s = document.querySelector("[data-problem]"); const pin = s.querySelector(".hc-prob-pin"); return { top: s.getBoundingClientRect().top + scrollY, stack: s.classList.contains("is-stack"), fs: getComputedStyle(s.querySelector(".hc-pcard p")).fontSize, cardW: s.querySelector(".hc-pcard").getBoundingClientRect().width, cardH: s.querySelector(".hc-pcard").getBoundingClientRect().height }; });
  console.log("stack class:", info.stack, "statement font:", info.fs, "card:", Math.round(info.cardW) + "x" + Math.round(info.cardH));
  const vh = 900, len = vh * 3.8;
  for (const [name, f] of [["1-first", 0.02], ["2-two-stacked", 0.25], ["3-three", 0.5], ["4-four-stacked", 0.66], ["5-handoff-mid", 0.82], ["6-handoff-done", 0.97]]) {
    await p.evaluate(([t, y]) => window.scrollTo(0, t - 80 + y), [info.top, len * f]); await sleep(1800);
    const now = await p.evaluate(() => document.querySelector("[data-prob-now]").textContent);
    await p.screenshot({ path: `${out}/1440-${name}.jpg`, type: "jpeg", quality: 82 }); console.log(name, "counter", now);
  }
  await p.evaluate(([t, y]) => window.scrollTo(0, t + y + 400), [info.top, len]); await sleep(1200);
  await p.screenshot({ path: `${out}/1440-7-next-section.jpg`, type: "jpeg", quality: 82 });
});
await run(390, 844, async (p) => {
  await p.evaluate(() => document.querySelector("[data-problem]").scrollIntoView()); await sleep(1500);
  await p.screenshot({ path: `${out}/390-1-rail.jpg`, type: "jpeg", quality: 82 });
  const r = await p.evaluate(async () => { const l = document.querySelector("[data-prob-cards]"); const out = []; for (let i = 1; i < 4; i++) { l.scrollTo({ left: l.children[i].offsetLeft - 20 }); await new Promise((r) => setTimeout(r, 1400)); out.push([i, document.querySelectorAll("[data-prob-dot].is-on").length, [...document.querySelectorAll("[data-prob-dot]")].findIndex((d) => d.classList.contains("is-on")), l.children[i].classList.contains("is-play")]); } return out; });
  console.log("rail (card, onDots, activeDot, played):", JSON.stringify(r));
  await p.screenshot({ path: `${out}/390-2-rail-card4.jpg`, type: "jpeg", quality: 82 });
  await p.evaluate(() => document.querySelector("[data-prob-cards]").scrollTo({ left: 0 })); await sleep(1200);
  await p.evaluate(() => document.querySelector("[data-prob-end]").scrollIntoView({ block: "center" })); await sleep(800);
  await p.screenshot({ path: `${out}/390-3-handoff.jpg`, type: "jpeg", quality: 82 });
});
await b.close();
