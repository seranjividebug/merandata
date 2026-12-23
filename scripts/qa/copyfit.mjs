// New healthcare copy: does the case reel and the Accelerators section fit at 1536x730, 1366x650 and 390x844?   node scripts/qa/copyfit.mjs
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090", out = "docs/screenshots/healthcare/copy"; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
for (const [w, h] of [[1536, 730], [1366, 650], [390, 844]]) {
  const mob = w < 500;
  for (const path of ["/industries/healthcare/", "/solutions/hc-insights/"]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob });
    const p = await c.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
    await p.goto(BASE + path, { waitUntil: "load" }); await p.waitForTimeout(2500);
    const tag = `${w}-${path.includes("hc-insights") ? "hci" : "ind"}`;
    const reel = p.locator(".hc-reel"); await reel.scrollIntoViewIfNeeded(); await p.waitForSelector(".hc-reel.is-reel", { timeout: 15000 }); await p.waitForTimeout(800);
    for (let i = 0; i < 4; i++) {
      if (i) await p.click(`.hc-film li:nth-child(${i + 1}) button`); await p.waitForTimeout(1500);
      const m = await p.evaluate(() => { const on = document.querySelector(".hc-slide.is-on"), bd = on.querySelector(".hc-slide-body"), sec = document.querySelector(".hc-reel");
        const fit = innerHeight - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--hc-head")) || 81);
        const cut = [...bd.querySelectorAll("dd,h3,p,.hc-chips")].filter((e) => e.scrollHeight > e.clientHeight + 2 && getComputedStyle(e).display !== "-webkit-box").map((e) => e.className || e.tagName);
        return { secH: Math.round(sec.getBoundingClientRect().height), fit: Math.round(fit), bodyOver: bd.scrollHeight - bd.clientHeight, cut, ox: document.documentElement.scrollWidth - innerWidth }; });
      console.log(tag, "reel case", i + 1, JSON.stringify(m));
      if (i === 0 || i === 3) await reel.screenshot({ path: `${out}/${tag}-reel${i + 1}.png` });
    }
    if (path.includes("hc-insights")) {
      const acc = p.locator('section[aria-labelledby="hci-acc-h"]'); await acc.scrollIntoViewIfNeeded(); await p.waitForTimeout(1200);
      const m = await p.evaluate(() => { const s = document.querySelector('section[aria-labelledby="hci-acc-h"]'); return { h: Math.round(s.getBoundingClientRect().height), vh: innerHeight, ox: document.documentElement.scrollWidth - innerWidth }; });
      console.log(tag, "accelerators", JSON.stringify(m)); await acc.screenshot({ path: `${out}/${tag}-acc.png` });
      await p.evaluate(() => document.querySelectorAll(".hc-acc-more").forEach((d) => (d.open = true))); await p.waitForTimeout(400);
      await acc.screenshot({ path: `${out}/${tag}-acc-open.png` });
    }
    console.log(tag, "errors", errs.length); await c.close();
  }
}
await b.close();
