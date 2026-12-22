// One section = one screen. Measures every section against the visible height below the header at several window sizes,
// and (with SHOTS=1) saves a viewport screenshot per section.   node scripts/qa/fit.mjs        SHOTS=1 SIZES=1536x730,1366x650 node scripts/qa/fit.mjs
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090", out = "docs/screenshots/healthcare/fit"; mkdirSync(out, { recursive: true });
const SIZES = (process.env.SIZES || "1920x940,1536x730,1366x650,1280x600").split(",").map((s) => s.split("x").map(Number));
const PAGES = [["industry", "/industries/healthcare/"], ["hci", "/solutions/hc-insights/"]];
const b = await chromium.launch({ channel: "chrome", args: ["--ignore-gpu-blocklist", "--enable-webgl"] });
let bad = 0;
for (const [W, H] of SIZES) for (const [name, path] of PAGES) {
  const c = await b.newContext({ viewport: { width: W, height: H } });
  const p = await c.newPage(); await p.goto(BASE + path, { waitUntil: "networkidle" });
  await p.waitForSelector(".hc.is-motion", { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(1500);
  const rows = await p.evaluate(() => {
    const hh = document.querySelector(".header").getBoundingClientRect().height, target = innerHeight - hh;
    return [...document.querySelectorAll(".hc > section, .hc > .pin-spacer > section")].map((s, i) => {
      const pin = s.querySelector(".hc-prob-pin,.hc3d-pin") || s; const r = pin.getBoundingClientRect();
      // anything painted below the section (or clipped inside a hidden-overflow box)?
      let cut = 0; const lim = r.bottom + 1;
      pin.querySelectorAll("*").forEach((e) => { const cs = getComputedStyle(e); if (cs.visibility === "hidden" || +cs.opacity < 0.5 || cs.display === "none" || e.closest("svg,canvas,[hidden]") || e.closest(".hc3d-stage") || e.closest(".sr") || (e.closest(".hc-capsec .hc-group-head")) || (e.closest(".hc-pcard") && !e.closest(".hc-pcard.is-front"))) return; const b = e.getBoundingClientRect(); if (!b.width || !b.height) return; if (e.children.length === 0 && (b.bottom > lim || b.top < r.top - 1) && e.textContent.trim()) cut++; if (/hidden|clip/.test(cs.overflowY) && !cs.webkitLineClamp?.match(/\d/) && e.scrollHeight > e.clientHeight + 2 && !/-webkit-box/.test(cs.display) && !e.matches(".hc-hero,.hc-cta,.hc-slide-viz,.hc-prob-pin,.hc-problem,.hc-cap,.hc-pcard,.hc3d,.hc3d-pin")) cut++; });
      return { i, cls: s.className.replace(/\s+/g, "."), h: Math.round(r.height), target: Math.round(target), sh: pin.scrollHeight, cut };
    });
  });
  console.log(`\n${W}x${H} ${name}`);
  for (const r of rows) { const ok = Math.abs(r.h - r.target) <= 2 && !r.cut; if (!ok) bad++; console.log(`  ${ok ? "ok " : "BAD"} ${String(r.i).padStart(2)} ${r.cls.slice(0, 34).padEnd(34)} h=${r.h} target=${r.target} (${r.h - r.target >= 0 ? "+" : ""}${r.h - r.target}) cut=${r.cut}`); }
  if (process.env.SHOTS) {
    const hh = await p.evaluate(() => document.querySelector(".header").getBoundingClientRect().height);
    for (const r of rows) {
      await p.evaluate(([i, hh]) => { const s = [...document.querySelectorAll(".hc > section, .hc > .pin-spacer > section")][i]; const pin = s.querySelector(".hc-prob-pin,.hc3d-pin") || s; window.scrollTo(0, pin.getBoundingClientRect().top + scrollY - hh); }, [r.i, hh]);
      await p.waitForTimeout(1400);
      await p.screenshot({ path: `${out}/${W}x${H}-${name}-${String(r.i).padStart(2, "0")}.jpg`, type: "jpeg", quality: 78 });
    }
  }
  await c.close();
}
console.log("\nsections not one screen:", bad); await b.close();
