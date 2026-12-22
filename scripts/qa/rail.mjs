// Icon rail in "The problem": does the rail match the card on screen at every scroll position?  Screenshots at 1536x730 and 390.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const out = "docs/screenshots/healthcare/rail"; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
const p = await (await b.newContext({ viewport: { width: 1536, height: 730 } })).newPage();
await p.goto("http://localhost:8090/industries/healthcare/", { waitUntil: "networkidle" }); await p.waitForSelector(".hc-problem.is-rail", { timeout: 20000 }); await p.waitForTimeout(1500);
const len = 730 * 3.8;
const at = async (f) => { await p.evaluate(([f, len]) => { const s = document.querySelector("[data-problem]"); const hh = document.querySelector(".header").getBoundingClientRect().height; const st = s.getBoundingClientRect().top + scrollY - hh; scrollTo(0, st + len * f); }, [f, len]); await p.waitForTimeout(1500); };
const read = () => p.evaluate(() => { const cards = [...document.querySelectorAll("[data-pcard]")]; const cs = cards.map((c) => { const cm = getComputedStyle(c); return +cm.opacity; });
  const front = cs.reduce((a, o, i) => (o > 0.5 ? i : a), 0); const btns = [...document.querySelectorAll("[data-problem] [data-rail-btn]")];
  const a = btns.findIndex((x) => x.classList.contains("is-active")); const d = btns.filter((x) => x.classList.contains("is-done")).length;
  return { front, active: a, done: d, f: +getComputedStyle(document.querySelector("[data-problem] [data-rail]")).getPropertyValue("--f") }; });
let bad = 0;
for (let f = 0; f <= 1.0001; f += 0.05) { await at(Math.min(1, f)); const r = await read(); const ok = (r.active === r.front || r.active === -1) ; if (!ok) bad++; console.log(f.toFixed(2), JSON.stringify(r), ok ? "" : "MISMATCH"); }
console.log("mismatches:", bad);
for (const [n, f] of [["01", 0.02], ["03", 0.42], ["04", 0.62], ["end", 1]]) { await at(f); const el = await p.$("[data-problem] .hc-prob-left"); await p.screenshot({ path: `${out}/1536x730-${n}.jpg`, type: "jpeg", quality: 82 }); }
await b.close();
const m = await chromium.launch({ channel: "chrome" });
const q = await (await m.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
await q.goto("http://localhost:8090/industries/healthcare/", { waitUntil: "networkidle" }); await q.waitForSelector(".hc-problem.is-swipe", { timeout: 20000 });
await q.evaluate(() => document.querySelector("[data-problem]").scrollIntoView()); await q.waitForTimeout(800);
await q.click("[data-problem] [data-rail-btn]:nth-of-type(1) >> nth=2"); await q.waitForTimeout(1400);
await q.screenshot({ path: `${out}/390-03.jpg`, type: "jpeg", quality: 82 });
console.log("mobile active:", await q.evaluate(() => [...document.querySelectorAll("[data-problem] [data-rail-btn]")].map((x) => x.classList.contains("is-active") ? "A" : x.classList.contains("is-done") ? "D" : "-").join("")));
await m.close();
