// "How it works" 3D story check: loads the page, scrolls through the pin, screenshots stages, measures frame rate.
//   node scripts/qa/story3d.mjs [posters|video|mobile]       (needs npm run build && npm run qa:serve)
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090", PATH = "/industries/healthcare/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const mode = process.argv[2] || "shots";
const out = "docs/screenshots/healthcare/story3d"; mkdirSync(out, { recursive: true });
const args = process.env.SOFTGL ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] : ["--ignore-gpu-blocklist", "--enable-webgl"];
const b = await chromium.launch({ channel: "chrome", args });
const mobile = mode === "mobile";
const vp = mobile ? { width: 390, height: 844 } : (process.env.VP ? (([w, h]) => ({ width: w, height: h }))(process.env.VP.split("x").map(Number)) : { width: 1600, height: 900 });
const ctx = await b.newContext({ viewport: vp, hasTouch: mobile, isMobile: mobile, ...(mode === "video" ? { recordVideo: { dir: out, size: { width: 1280, height: 720 } } } : {}) });
const p = await ctx.newPage(); const errs = [];
p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
await p.goto(BASE + PATH, { waitUntil: "load" }); await sleep(3000);
const pinLen = vp.height * (mobile ? 3 : 5);
await p.waitForSelector(".hc3d.is-pinned3d", { timeout: 20000 }); await sleep(1500);
const top = await p.evaluate(() => document.querySelector("[data-story3d]").getBoundingClientRect().top + scrollY);
const go = async (f) => { await p.evaluate(([t, y]) => window.scrollTo(0, t - 80 + y), [top, pinLen * f]); };
await go(0); await sleep(6000);
const info = await p.evaluate(() => { const c = document.querySelector(".hc3d-canvas canvas"); let r = "none"; if (c) { const gl = c.getContext("webgl2"); const e = gl && gl.getExtension("WEBGL_debug_renderer_info"); r = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : "unknown"; } const s = document.querySelector("[data-story3d]"); return { canvas: !!c, renderer: r, ready: s.classList.contains("is-ready"), pinned: s.classList.contains("is-pinned3d"), w: c && c.width, h: c && c.height }; });
console.log("scene:", JSON.stringify(info));
if (mode === "shots" || mode === "posters" || mobile) {
  const stages = [["01-sources", 0.1], ["02-integration", 0.3], ["03-hub", 0.5], ["04-model", 0.7], ["05-analytics", 0.96]];
  for (const [n, f] of stages) {
    await go(f); await sleep(4500);
    if (mode === "posters") { await p.addStyleTag({ content: ".hc3d-wrap,.hc3d-shade,.hc3d-posters{display:none!important}" }); await p.evaluate(() => document.querySelectorAll("body *").forEach((e) => { if (getComputedStyle(e).position === "fixed" && !e.closest(".hc3d")) e.style.display = "none"; })); await sleep(600); }
    const r = await p.evaluate(() => { const b = document.querySelector(".hc3d-pin").getBoundingClientRect(); return { x: 0, y: Math.max(0, b.top), width: innerWidth, height: Math.min(b.height, innerHeight - Math.max(0, b.top)) }; });
    await p.screenshot({ clip: r, path: `${out}/${mobile ? "390" : mode === "posters" ? "poster" : (process.env.VP || "1440")}-${n}.jpg`, type: "jpeg", quality: 88 });
    console.log("shot", n);
  }
  // frame rate while scrolling steadily through the pin
  await go(0); await sleep(1000);
  const fps = await p.evaluate(async (len) => {
    let frames = 0, t0 = performance.now(); let raf; const tick = () => { frames++; raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick);
    const start = performance.now(); const dur = 8000; const y0 = scrollY;
    await new Promise((res) => { const step = () => { const k = Math.min(1, (performance.now() - start) / dur); window.scrollTo(0, y0 + len * k); if (k < 1) requestAnimationFrame(step); else res(); }; step(); });
    cancelAnimationFrame(raf); return { fps: Math.round(frames / ((performance.now() - t0) / 1000)), selfReported: window.__hcStoryFps };
  }, pinLen);
  console.log("fps while scrolling:", JSON.stringify(fps));
}
if (mode === "video") {
  await p.mouse.move(800, 450);
  for (let i = 0; i < 160; i++) { await p.mouse.wheel(0, 70); await sleep(50); }
  await sleep(1500);
}
console.log("errors:", errs.length ? errs.slice(0, 5) : 0);
await ctx.close(); await b.close();
