// "What leaders see": four sample dashboards in an auto-playing coverflow (desktop) or a swipe carousel (under 1024px).
// All four titles and bullet lists are plain HTML in the prerendered page; the dashboards themselves are client-only sample visuals.
// The auto-play timer is the CSS animation on the active pill's progress line (5s): when it ends the next slide comes in. Pausing the
// animation (hover, focus, off-screen, pause button) therefore pauses the timer and the line together.
import { useCallback, useEffect, useRef, useState } from "react";
import { LEADERS } from "../data/healthcare";
import DashboardPanel from "./dashboards";

const MOBILE = "(max-width: 1023px)";
const REDUCED = "(prefers-reduced-motion: reduce)";

export default function Leaders() {
  const items = LEADERS.tabs; const n = items.length;
  const [on, setOn] = useState(0);
  const [stamp, setStamp] = useState(0); // bumps on every change, so the active dashboard replays its count-up and draw-in
  const [live, setLive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const root = useRef(null); const stage = useRef(null); const drag = useRef(null); const quiet = useRef(false); const raf = useRef(0);

  useEffect(() => {
    const m = window.matchMedia(MOBILE); const r = window.matchMedia(REDUCED);
    const sync = () => setMobile(m.matches);
    sync(); setLive(true); setPlaying(!r.matches);
    m.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current);
    return () => { m.removeEventListener("change", sync); io.disconnect(); cancelAnimationFrame(raf.current); };
  }, []);

  const step = () => { const k = stage.current?.children; return k && k.length > 1 ? k[1].offsetLeft - k[0].offsetLeft : 0; };
  /** Go to slide i. `byUser` also stops the auto-play. */
  const go = useCallback((i, byUser = false) => {
    const j = ((i % n) + n) % n;
    if (byUser) setPlaying(false);
    if (mobile) { const s = stage.current, w = step(); if (s && w) s.scrollTo({ left: j * w, behavior: window.matchMedia(REDUCED).matches ? "auto" : "smooth" }); }
    setOn((cur) => { if (cur !== j) setStamp((x) => x + 1); return j; });
  }, [n, mobile]);

  // swipe on a phone: follow the scroll position
  const onScroll = () => {
    if (!mobile) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => { const w = step(); if (!w) return; const j = Math.max(0, Math.min(n - 1, Math.round(stage.current.scrollLeft / w))); setOn((cur) => { if (cur !== j) setStamp((x) => x + 1); return j; }); });
  };

  const down = (e) => { setPlaying(false); quiet.current = false; drag.current = { x: e.clientX }; };
  const up = (e) => {
    const d = drag.current; drag.current = null; if (!d || mobile) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 48) { quiet.current = true; go(on + (dx < 0 ? 1 : -1), true); }
  };
  const key = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(on + 1, true); } else if (e.key === "ArrowLeft") { e.preventDefault(); go(on - 1, true); }
  };
  const paused = hold || !seen;
  const pos = (i) => ((i - on + n + 1) % n) - 1; // -1 left, 0 centre, 1 right, 2 far right

  return (
    <section ref={root} className={"hc-light hcl" + (live ? " is-live" : "") + (playing ? " is-playing" : "")} aria-labelledby="hc-leaders-h" aria-roledescription="carousel" aria-label="Sample dashboards">
      <div className="wrap">
        <header className="hcl-head">
          <div>
            <p className="hc-eyebrow">Dashboards</p>
            <span className="hc-rule" aria-hidden="true" />
            <h2 id="hc-leaders-h">{LEADERS.title}</h2>
          </div>
          <p className="hc-intro">{LEADERS.intro}</p>
        </header>
      </div>
      <div className="hcl-view" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
        <div ref={stage} className="hcl-stage" tabIndex={live ? 0 : undefined} aria-label="Dashboards. Use the left and right arrow keys to change slide." onKeyDown={key} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { drag.current = null; }} onScroll={onScroll}>
          {items.map((t, i) => {
            const p = pos(i); const active = i === on;
            return (
              <div key={t.id} className={"hcl-slide" + (active ? " is-active" : "")} data-pos={mobile ? undefined : p} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}: ${t.title}`}
                onClick={() => { if (quiet.current) { quiet.current = false; return; } if (!active && !mobile) go(i, true); }}>
                <div className="hcl-panel" aria-hidden="true"><DashboardPanel key={active ? "a" + stamp : "s"} kind={t.id} animate={active && live} /></div>
                <div className="hcl-cap" aria-hidden={live && !active ? "true" : undefined}>
                  <h3>{t.title}</h3>
                  <ul className="hc-ticks">{t.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="wrap">
        <div className="hcl-nav" role="group" aria-label="Choose a dashboard">
          <button type="button" className="hcl-arrow" onClick={() => go(on - 1, true)} aria-label="Previous dashboard"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg></button>
          <div className="hcl-pills">
            {items.map((t, i) => (
              <button key={t.id} type="button" className={"hcl-pill" + (i === on ? " is-on" : "")} aria-current={i === on ? "true" : undefined} onClick={() => go(i, true)}>
                <span className="hcl-pill-t">{t.label}</span>
                {i === on && <i key={stamp} className={"hcl-prog" + (playing ? " is-run" : "") + (paused ? " is-paused" : "")} onAnimationEnd={() => playing && go(on + 1)} aria-hidden="true" />}
              </button>
            ))}
          </div>
          <button type="button" className="hcl-arrow" onClick={() => go(on + 1, true)} aria-label="Next dashboard"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg></button>
          <button type="button" className="hcl-arrow hcl-play" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Pause auto-play" : "Start auto-play"} aria-pressed={playing}>
            {playing ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>}
          </button>
        </div>
        <p className="sr" aria-live={playing ? "off" : "polite"}>{`Dashboard ${on + 1} of ${n}: ${items[on].title}`}</p>
      </div>
    </section>
  );
}
