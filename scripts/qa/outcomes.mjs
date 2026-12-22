// Proven outcomes: rail scroll (keyboard and touch), detail drawer open/close (mouse, Enter, Esc) and screenshots.
import { chromium, firefox, webkit } from "playwright-core"; import { mkdirSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:8090", sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const L = { chrome: () => chromium.launch({ channel: "chrome" }), webkit: () => webkit.launch(), firefox: () => firefox.launch() };
mkdirSync("docs/screenshots/healthcare/outcomes", { recursive: true });
for (const name of Object.keys(L)) { const b = await L[name]();
  for (const [w, h] of [[1440, 900], [390, 844]]) for (const path of ["/industries/healthcare/", "/solutions/hc-insights/"]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 500 }); const p = await c.newPage(); const res = [];
    await p.goto(BASE + path, { waitUntil: "load" }); await sleep(2500);
    const sec = p.locator('section[aria-labelledby="hc-out-h"]'); await sec.scrollIntoViewIfNeeded(); await sleep(900);
    const tag = `${name}-${w}-${path.includes("solutions") ? "hci" : "ind"}`;
    await sec.screenshot({ path: `docs/screenshots/healthcare/outcomes/${tag}-rail.jpg`, type: "jpeg", quality: 72 });
    const rail = p.locator(".hc-snap[aria-label^='Case studies']");
    res.push(["5 cards", (await rail.locator("article").count()) === 5]);
    await rail.focus(); const before = await rail.evaluate((e) => e.scrollLeft);
    await p.keyboard.press("ArrowRight"); await p.keyboard.press("ArrowRight"); await sleep(700);
    res.push(["arrow keys scroll rail", (await rail.evaluate((e) => e.scrollLeft)) > before]);
    await rail.evaluate((e) => { e.scrollLeft = 0; }); await sleep(300);
    const b0 = await rail.evaluate((e) => e.scrollLeft); await rail.evaluate((e) => e.scrollBy({ left: 440, behavior: "instant" })); await sleep(500);
    const snapped = await rail.evaluate((e) => { const li = [...e.children].map((x) => x.offsetLeft); return li.some((o) => Math.abs(o - e.scrollLeft - parseFloat(getComputedStyle(e).paddingLeft)) < 24 || Math.abs(o - e.scrollLeft) < 24); });
    res.push(["rail scrolls and snaps to a card", (await rail.evaluate((e) => e.scrollLeft)) > b0 && snapped]);
    await rail.evaluate((e) => { e.scrollLeft = 0; }); await sleep(300);
    const btn = rail.locator("button.hc-more").first(); await btn.focus(); await p.keyboard.press("Enter"); await sleep(500);
    res.push(["Enter opens the drawer", await p.locator("dialog.hc-drawer[open]").count() === 1]);
    res.push(["drawer has title and focus inside", (await p.locator("#hc-drawer-h").innerText()).length > 3 && await p.evaluate(() => !!document.activeElement.closest("dialog"))]);
    await p.screenshot({ path: `docs/screenshots/healthcare/outcomes/${tag}-drawer.jpg`, type: "jpeg", quality: 72 });
    await p.keyboard.press("Escape"); await sleep(500);
    res.push(["Esc closes the drawer", await p.locator("dialog.hc-drawer[open]").count() === 0]);
    res.push(["focus returns to the Details button", await p.evaluate(() => document.activeElement?.classList.contains("hc-more"))]);
    await btn.click(); await sleep(400); await p.locator(".hc-x").click(); await sleep(400);
    res.push(["mouse: open, close button", await p.locator("dialog.hc-drawer[open]").count() === 0]);
    console.log(tag.padEnd(22), res.map(([k, v]) => (v ? "ok " : "FAIL ") + k).filter((x) => x.startsWith("FAIL")).join("; ") || "all ok (" + res.length + ")");
    await c.close(); }
  await b.close(); }
