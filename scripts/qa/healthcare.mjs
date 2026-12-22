// Healthcare pages check: section screenshots, horizontal overflow, console errors and the pinned story, per browser and width.
//   npm run build && npm run qa:serve   (port 8090), then:   node scripts/qa/healthcare.mjs [chrome|webkit|firefox ...]
// Output: docs/screenshots/healthcare/<browser>/<width>/<page>-<nn>-<section>.jpg and docs/screenshots/healthcare/report.json
import { chromium, firefox, webkit } from "playwright-core";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE = process.env.BASE || "http://localhost:8090";
const PAGES = [["industry", "/industries/healthcare/"], ["hc-insights", "/solutions/hc-insights/"]];
const WIDTHS = [[390, 844], [768, 1024], [1440, 900]];
const LAUNCH = { chrome: () => chromium.launch({ channel: "chrome" }), webkit: () => webkit.launch(), firefox: () => firefox.launch() };
const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(LAUNCH);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const report = [];

for (const name of want) {
  const browser = await LAUNCH[name]();
  for (const [w, h] of WIDTHS) {
    for (const [page, path] of PAGES) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000, isMobile: w < 500 && name !== "firefox", deviceScaleFactor: 1 });
      const p = await ctx.newPage();
      const errors = [];
      p.on("pageerror", (e) => errors.push("pageerror: " + e.message));
      p.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
      p.on("requestfailed", (r) => errors.push("requestfailed: " + r.url()));
      await p.goto(BASE + path, { waitUntil: "load" });
      await sleep(2500); // hydration starts when the browser is idle
      const dir = `docs/screenshots/healthcare/${name}/${w}`;
      mkdirSync(dir, { recursive: true });
      const total = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += Math.round(h * 0.7)) { await p.evaluate((v) => window.scrollTo(0, v), y); await sleep(120); }
      await p.evaluate(() => window.scrollTo(0, 0)); await sleep(500);
      const secs = await p.$$(".hc > section");
      for (let i = 0; i < secs.length; i++) {
        const id = await secs[i].evaluate((e) => (e.getAttribute("aria-labelledby") || e.className).replace(/\W+/g, "-").slice(0, 24));
        await secs[i].scrollIntoViewIfNeeded(); await sleep(700);
        const isStory = await secs[i].evaluate((e) => e.hasAttribute("data-story"));
        if (isStory) { // pinned section: viewport shots at five scroll depths
          const top = await secs[i].evaluate((e) => e.getBoundingClientRect().top + scrollY);
          for (const k of [0.05, 0.3, 0.5, 0.7, 0.95]) { await p.evaluate(([t, hh, kk]) => window.scrollTo(0, t - 80 + kk * hh * 3), [top, h, k]); await sleep(700); await p.screenshot({ path: `${dir}/${page}-${String(i).padStart(2, "0")}-${id}-${k}.jpg`, type: "jpeg", quality: 70 }); }
        } else {
          await secs[i].screenshot({ path: `${dir}/${page}-${String(i).padStart(2, "0")}-${id}.jpg`, type: "jpeg", quality: 70 }).catch((e) => errors.push("shot: " + e.message.split("\n")[0]));
        }
      }
      const m = await p.evaluate(() => ({
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        h1: document.querySelectorAll("h1").length,
        imgsNoAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
        motion: !!document.querySelector(".hc.is-motion"),
        cls: 0,
      }));
      report.push({ browser: name, width: w, page, ...m, errors: [...new Set(errors)].slice(0, 6) });
      await ctx.close();
    }
  }
  await browser.close();
}
mkdirSync("docs/screenshots/healthcare", { recursive: true });
writeFileSync("docs/screenshots/healthcare/report.json", JSON.stringify(report, null, 1));
for (const r of report) console.log(r.browser, r.width, r.page, "overflow", r.overflowX, "h1", r.h1, "noalt", r.imgsNoAlt, "motion", r.motion, r.errors.length ? "ERR " + r.errors.join(" | ") : "ok");
