// Sections used on /industries/healthcare/ and (Proven outcomes, CTA) on /solutions/hc-insights/.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AnimatedButton from "../components/AnimatedButton";
import { useSectionLink } from "../nav";
import { CTA, ENGAGEMENT, HERO, HC_INSIGHTS_PATH, LEADERS, OUTCOMES, PROBLEM, STORY, TEASER, TRUST } from "../data/healthcare";
import { CARD_VISUALS, HandoffNode } from "./problemVisuals";
import { Photo } from "./kit";
import { IMAGES } from "./images";
import { Dashboard, FlowDiagram, HeroCard, PlatformPanel } from "./visuals";
import { HC } from "../data/healthcare";

const Head2 = ({ id, eyebrow, title, intro, light }) => (
  <header className={"hc-head" + (light ? " on-dark" : "")}>
    {eyebrow && <p className="hc-eyebrow">{eyebrow}</p>}
    <span className="hc-rule" aria-hidden="true" />
    <h2 id={id}>{title}</h2>
    {intro && <p className="hc-intro">{intro}</p>}
  </header>
);
export { Head2 };

/* 1 HERO */
export function IndustryHero() {
  const link = useSectionLink();
  const im = IMAGES.hero;
  return (
    <section className="hc-hero" data-hero aria-labelledby="hc-h1">
      <div className="hc-hero-bg" aria-hidden="true">
        <div className="hc-zoom" data-zoom><Photo name="hero" widths={im.widths} ratio={im.ratio} sizes="(max-width:700px) 450vw, 100vw" alt="" eager style={{ objectPosition: im.focal }} /></div>
        <div className="hc-scrim hc-scrim-art" />
      </div>
      <div className="wrap hc-hero-in">
        <div className="hc-hero-copy">
          <p className="hc-label">{HERO.label}</p>
          <h1 id="hc-h1">{HERO.h1}</h1>
          <p className="hc-sub">{HERO.sub}</p>
          <div className="hc-btns">
            <AnimatedButton variant="light" shine {...link("contact", undefined, "healthcare")}>Talk to Our Team</AnimatedButton>
            <AnimatedButton variant="ghost" to={HC_INSIGHTS_PATH}>Explore HC Insights</AnimatedButton>
          </div>
        </div>
        <div className="hc-hero-card" data-parallax="-10" aria-hidden="true"><HeroCard /></div>
      </div>
    </section>
  );
}

/* 2 PROBLEM */
export function ProblemBand() {
  return (
    <section className="hc-dark hc-problem" aria-labelledby="hc-problem-h" data-problem>
      <div className="hc-prob-pin">
        <div className="hc-problem-photo" aria-hidden="true"><Photo name="pharmacy" widths={IMAGES.pharmacy.widths} ratio={IMAGES.pharmacy.ratio} sizes="(min-width:1024px) 50vw, 100vw" style={{ objectPosition: IMAGES.pharmacy.focal }} /></div>
        <div className="wrap hc-prob-grid">
          <div className="hc-prob-left">
            <p className="hc-eyebrow on-dark">The problem</p>
            <h2 id="hc-problem-h" className="hc-problem-title">{PROBLEM.title}</h2>
            <p className="hc-prob-support">{PROBLEM.support}</p>
            <div className="hc-prob-progress" aria-hidden="true">
              <span className="hc-prob-count"><b data-prob-now>01</b> / {String(PROBLEM.statements.length).padStart(2, "0")}</span>
              <span className="hc-prob-bar"><i data-prob-bar /></span>
            </div>
          </div>
          <div className="hc-prob-right">
            <ol className="hc-prob-cards" data-prob-cards aria-label="Four reporting problems, scroll sideways" tabIndex={0}>
              {PROBLEM.statements.map((s, i) => {
                const Visual = CARD_VISUALS[i];
                return (
                  <li key={s} className="hc-pcard" data-pcard>
                    <span className="hc-pcard-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <p>{s}</p>
                    <div className="hc-pcard-viz"><Visual /></div>
                    <span className="hc-pcard-dim" aria-hidden="true" />
                  </li>
                );
              })}
            </ol>
            <div className="hc-prob-dots" aria-hidden="true">
              {PROBLEM.statements.map((s, i) => <span key={s} data-prob-dot className={i === 0 ? "is-on" : undefined} />)}
            </div>
            <div className="hc-prob-end" data-prob-end>
              <HandoffNode />
              <p>{PROBLEM.handoff}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3 PINNED STORY */
export function DataStory() {
  const labels = STORY.stages.map((s) => s.title.split(" & ")[0]);
  return (
    <section className="hc-story" aria-labelledby="hc-story-h" data-story>
      <div className="hc-story-pin">
        <div className="wrap">
          <Head2 id="hc-story-h" eyebrow="How it works" title={STORY.title} intro={STORY.intro} light />
          <div className="hc-story-grid">
            <ol className="hc-story-list">
              {STORY.stages.map((s) => (
                <li key={s.id} data-step>
                  <span className="hc-step-n">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <ul className="hc-chips" aria-label={s.title + " details"}>{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
            <div className="hc-story-viz" aria-hidden="true"><FlowDiagram labels={labels} /></div>
          </div>
          <div className="hc-rail" aria-hidden="true"><i data-rail /></div>
        </div>
      </div>
    </section>
  );
}

/* 4 WHAT LEADERS SEE */
export function LeadersTabs() {
  const [on, setOn] = useState(0);
  const refs = useRef([]);
  const onKey = (e) => {
    const n = LEADERS.tabs.length;
    const next = e.key === "ArrowRight" ? (on + 1) % n : e.key === "ArrowLeft" ? (on + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
    if (next === null) return;
    e.preventDefault(); setOn(next); refs.current[next]?.focus();
  };
  return (
    <section className="hc-light" aria-labelledby="hc-leaders-h">
      <div className="wrap">
        <Head2 id="hc-leaders-h" eyebrow="Dashboards" title={LEADERS.title} intro={LEADERS.intro} />
        <div className="hc-tablist" role="tablist" aria-label="Performance views" onKeyDown={onKey}>
          {LEADERS.tabs.map((t, i) => (
            <button key={t.id} ref={(el) => { refs.current[i] = el; }} role="tab" id={"tab-" + t.id} aria-selected={on === i} aria-controls={"panel-" + t.id} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}>{t.label}</button>
          ))}
        </div>
        <div className="hc-panels">
          {LEADERS.tabs.map((t, i) => (
            <div key={t.id} role="tabpanel" id={"panel-" + t.id} aria-labelledby={"tab-" + t.id} className={"hc-panel" + (on === i ? " is-on" : "")} tabIndex={on === i ? 0 : -1}>
              <div className="hc-panel-copy">
                <h3>{t.title}</h3>
                <ul className="hc-ticks">{t.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
              <figure className="hc-panel-viz"><Dashboard kind={t.id} /><figcaption>{LEADERS.note}</figcaption></figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 5 HC INSIGHTS TEASER */
export function HcTeaser() {
  return (
    <section className="hc-dark hc-teaser" aria-labelledby="hc-teaser-h">
      <div className="wrap hc-split">
        <div className="hc-teaser-viz" data-parallax="-6" aria-hidden="true"><PlatformPanel labels={HC.panel} core={HC.panelCore} /></div>
        <div>
          <p className="hc-eyebrow on-dark">Solution</p>
          <span className="hc-rule" aria-hidden="true" />
          <h2 id="hc-teaser-h">{TEASER.title}</h2>
          <p className="hc-intro on-dark">{TEASER.text}</p>
          <p className="hc-intro on-dark">{TEASER.text2}</p>
          <div className="hc-btns"><AnimatedButton variant="light" to={HC_INSIGHTS_PATH}>{TEASER.cta}</AnimatedButton></div>
        </div>
      </div>
    </section>
  );
}

/* 6 PROVEN OUTCOMES (behind a flag; also used on the HC Insights page) */
export function ProvenOutcomes() {
  const [open, setOpen] = useState(null);
  const dlg = useRef(null);
  const last = useRef(null);
  const c = open === null ? null : OUTCOMES.cases[open];
  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (c && !d.open) d.showModal();
    if (!c && d.open) d.close();
  }, [c]);
  const close = () => { setOpen(null); last.current?.focus(); };
  return (
    <section className="hc-light hc-mist" aria-labelledby="hc-out-h">
      <div className="wrap"><Head2 id="hc-out-h" eyebrow="Case studies" title={OUTCOMES.title} intro={OUTCOMES.intro} /></div>
      <ul className="hc-snap" aria-label="Case studies, scroll sideways" tabIndex={0}>
        {OUTCOMES.cases.map((k, i) => (
          <li key={k.id}>
            <article className="hc-case">
              <p className="hc-case-client">{k.client}</p>
              <h3>{k.title}</h3>
              <dl>
                <dt>Challenge</dt><dd>{k.challenge}</dd>
                <dt>What we built</dt><dd>{k.built}</dd>
                <dt>Result</dt><dd>{k.result}</dd>
              </dl>
              <ul className="hc-chips light">{k.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <button type="button" className="hc-more" onClick={(e) => { last.current = e.currentTarget; setOpen(i); }} aria-label={`Open details: ${k.title}`}>Details <span aria-hidden="true">→</span></button>
            </article>
          </li>
        ))}
      </ul>
      <dialog ref={dlg} className="hc-drawer" aria-labelledby="hc-drawer-h" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dlg.current) close(); }}>
        {c && (
          <div className="hc-drawer-in">
            <button type="button" className="hc-x" onClick={close} aria-label="Close details">×</button>
            <p className="hc-case-client">{c.client}</p>
            <h3 id="hc-drawer-h">{c.title}</h3>
            {c.figures && <ul className="hc-figs">{c.figures.map((f) => <li key={f.label}><strong>{f.value}</strong><span>{f.label}</span></li>)}</ul>}
            <h4>Challenge</h4><p>{c.challenge}</p>
            <h4>What we built</h4><p>{c.built}</p>
            <h4>Result</h4><p>{c.result}</p>
            <ul className="hc-chips light">{c.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        )}
      </dialog>
    </section>
  );
}

/* 7 HOW WE WORK */
export function Engagement() {
  return (
    <section className="hc-light" aria-labelledby="hc-eng-h">
      <div className="wrap">
        <Head2 id="hc-eng-h" eyebrow="Engagement" title={ENGAGEMENT.title} intro={ENGAGEMENT.intro} />
        <ol className="hc-timeline">
          {ENGAGEMENT.models.map((m) => (
            <li key={m.n} data-reveal>
              <span className="hc-dot" aria-hidden="true" />
              <span className="hc-tl-n">{m.n}</span>
              <h3>{m.title}</h3>
              <p className="hc-time">{m.time}</p>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 8 TRUST */
export function Trust() {
  return (
    <section className="hc-light hc-mist" aria-labelledby="hc-trust-h">
      <div className="wrap">
        <div className="hc-trust-wrap">
          <figure className="hc-trust-photo"><Photo name="clinician-tablet" widths={IMAGES["clinician-tablet"].widths} ratio={IMAGES["clinician-tablet"].ratio} sizes="(min-width:1024px) 40vw, 100vw" alt="Two clinicians in white coats reviewing information on a tablet together" style={{ objectPosition: IMAGES["clinician-tablet"].focal }} /></figure>
          <div>
            <Head2 id="hc-trust-h" eyebrow="Trust" title={TRUST.title} />
            <ul className="hc-trust">
              {TRUST.statements.map((s) => <li key={s.title} data-reveal><h3>{s.title}</h3><p>{s.text}</p></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 9 CTA */
export function CtaBand({ copy = CTA, image = "cta", interest = "healthcare" }) {
  const link = useSectionLink();
  const im = IMAGES[image];
  return (
    <section className="hc-cta" aria-labelledby={"hc-cta-h-" + image}>
      <div className="hc-cta-bg" aria-hidden="true"><Photo name={image} widths={im.widths} ratio={im.ratio} sizes="100vw" style={{ objectPosition: im.focal }} /><div className="hc-scrim hc-scrim-cta" /></div>
      <div className="wrap hc-cta-in">
        <h2 id={"hc-cta-h-" + image}>{copy.title}</h2>
        <p>{copy.text}</p>
        <div className="hc-btns"><AnimatedButton variant="light" shine {...link("contact", undefined, interest)}>{copy.button}</AnimatedButton></div>
      </div>
    </section>
  );
}

export { Link };
