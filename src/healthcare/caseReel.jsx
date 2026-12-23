// "Proven outcomes" as a case reel: one case at a time on a large stage, a filmstrip underneath to switch.
// The static markup holds all four cases in full (crawlers and no-JS see them stacked). After hydration the reel takes over.
import { useCallback, useEffect, useRef, useState } from "react";
import { OUTCOMES } from "../data/healthcare";
import { CaseOverlay } from "./caseVisuals";
import { IMAGES } from "./images";
import { Photo } from "./kit";
import IconRail from "./iconRail";

const CASE_ICONS = { "pharmacy-consolidation": "hub", "healthcare-pharmacy-integration": "network", "340b-compliance": "scan", "financial-reporting": "timeline" };

// One picture per case, taken from the site's own graded photo set
const PHOTO = { "pharmacy-consolidation": "pharmacy", "healthcare-pharmacy-integration": "data-centre", "340b-compliance": "team-review", "financial-reporting": "clinician-tablet" };
const pad = (n) => String(n).padStart(2, "0");

export default function CaseReel() {
  const cases = OUTCOMES.cases, total = cases.length;
  const [on, setOn] = useState(0);
  const [live, setLive] = useState(false); // true once the browser runs the reel
  const [rm, setRm] = useState(false);
  const touch = useRef(null);
  const [open, setOpen] = useState(null); // case shown in the details drawer (full text)
  const dlg = useRef(null), last = useRef(null);
  const c = open === null ? null : cases[open];
  useEffect(() => { const d = dlg.current; if (!d) return; if (c && !d.open) d.showModal(); if (!c && d.open) d.close(); }, [c]);
  const close = () => { setOpen(null); last.current?.focus(); };
  useEffect(() => { setLive(true); setRm(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  const go = useCallback((i) => setOn(((i % total) + total) % total), [total]);
  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(on + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(on - 1); }
  };
  return (
    <section className={"hc-light hc-mist hc-reel" + (live ? " is-reel" : "")} aria-labelledby="hc-out-h">
      <div className="wrap">
        <div className="hc-reel-head">
          <header className="hc-head">
            <p className="hc-eyebrow">Case studies</p>
            <span className="hc-rule" aria-hidden="true" />
            <h2 id="hc-out-h">{OUTCOMES.title}</h2>
            <p className="hc-intro">{OUTCOMES.intro}</p>
          </header>
          <div className="hc-reel-ctl" role="group" aria-label="Case navigation">
            <IconRail small label="Choose a case" active={on} onSelect={go} items={cases.map((k) => ({ label: `Show case: ${k.title}`, icon: CASE_ICONS[k.id] }))} />
            <button type="button" className="hc-reel-btn" onClick={() => go(on - 1)} aria-label="Previous case"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
            <button type="button" className="hc-reel-btn" onClick={() => go(on + 1)} aria-label="Next case"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
          </div>
        </div>

        <div className="hc-stage" role="region" aria-roledescription="carousel" aria-label="Case studies"
          onKeyDown={onKey}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (Math.abs(dx) > 48) go(on + (dx < 0 ? 1 : -1)); }}>
          {cases.map((k, i) => {
            const im = IMAGES[PHOTO[k.id]], active = i === on;
            return (
              <div key={k.id} className={"hc-slide" + (active ? " is-on" : "")} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${total}`} {...(live && !active ? { inert: "" } : {})}>
                <div className="hc-slide-viz" aria-hidden="true">
                  <Photo name={PHOTO[k.id]} widths={im.widths} ratio={im.ratio} sizes="(min-width:1024px) 55vw, 100vw" style={{ objectPosition: im.focal }} />
                  <div className="hc-slide-grade" />
                  {live && active && <CaseOverlay id={k.id} rm={rm} />}
                  <span className="hc-slide-n">{pad(i + 1)}</span>
                </div>
                <div className="hc-slide-body">
                  <p className="hc-case-client">{k.client}</p>
                  <h3>{k.title}</h3>
                  <p className="hc-case-desc">{k.description}</p>
                  {k.figures && <ul className="hc-figs">{k.figures.map((f) => <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>)}</ul>}
                  <dl>
                    <dt>Challenge</dt><dd>{k.challenge}</dd>
                    <dt>Solution</dt><dd>{k.solution}</dd>
                    <dt>Outcome</dt><dd>{k.outcome}</dd>
                    <dt>Result</dt><dd>{k.result}</dd>
                  </dl>
                  <ul className="hc-chips light">{k.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                  <button type="button" className="hc-more" onClick={(e) => { last.current = e.currentTarget; setOpen(i); }} aria-label={`Read the full case: ${k.title}`}>Full case <span aria-hidden="true">→</span></button>
                </div>
              </div>
            );
          })}
        </div>

        <dialog ref={dlg} className="hc-drawer" aria-labelledby="hc-drawer-h" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dlg.current) close(); }}>
          {c && (
            <div className="hc-drawer-in">
              <button type="button" className="hc-x" onClick={close} aria-label="Close details">×</button>
              <p className="hc-case-client">{c.client}</p>
              <h3 id="hc-drawer-h">{c.title}</h3>
              <p>{c.description}</p>
              {c.figures && <ul className="hc-figs">{c.figures.map((f) => <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>)}</ul>}
              <h4>Challenge</h4><p>{c.challenge}</p>
              <h4>Solution</h4><p>{c.solution}</p>
              <h4>Outcome</h4><p>{c.outcome}</p>
              <h4>Result</h4><p>{c.result}</p>
              <ul className="hc-chips light">{c.tech.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
        </dialog>

        <ol className="hc-film" aria-label="Choose a case">
          {cases.map((k, i) => (
            <li key={k.id}>
              <button type="button" className={"hc-film-btn" + (i === on ? " is-on" : "")} onClick={() => go(i)} aria-label={`Show case ${i + 1} of ${total}: ${k.title}`} aria-current={i === on ? "true" : undefined}>
                <span className="hc-film-pic" aria-hidden="true"><Photo name={PHOTO[k.id]} widths={[640]} ratio={IMAGES[PHOTO[k.id]].ratio} sizes="200px" /></span>
                <span className="hc-film-n" aria-hidden="true">{pad(i + 1)}</span>
                <span className="hc-film-t" aria-hidden="true">{k.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
