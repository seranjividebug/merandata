// Sections that only appear on /solutions/hc-insights/.
import { useEffect, useRef, useState } from "react";
import AnimatedButton from "../components/AnimatedButton";
import { Breadcrumb } from "../components/QlikBits";
import { useSectionLink } from "../nav";
import { seoFor } from "../seo";
import { ACCELERATORS, CAPABILITIES, HC, HC_INSIGHTS_PATH, OFFERINGS } from "../data/healthcare";
import { CapArt } from "./visuals";
import HcHeroShell, { PanelVisual } from "./hero";
import { Head2 } from "./sections";

export function HcHero() {
  const link = useSectionLink();
  return (
    <HcHeroShell
      id="hci-h1" crumbs={<Breadcrumb trail={seoFor(HC_INSIGHTS_PATH).trail} />} label={HC.label} h1={HC.h1} sub={HC.text}
      visual={<PanelVisual labels={HC.panel} core={HC.panelCore} />}
      buttons={<>
        <AnimatedButton shine className="hero-btn" {...link("contact", undefined, "healthcare")}>Talk to Our Team</AnimatedButton>
        <AnimatedButton variant="ghost" className="hero-btn" href="#capabilities">Explore Capabilities</AnimatedButton>
      </>}
    />
  );
}

/** Two groups of big numbered cards in a horizontal snap rail (arrows scroll it one card at a time). */
function Rail({ group, gi, active }) {
  const ref = useRef(null);
  const by = (dir) => { const el = ref.current; if (el) el.scrollBy({ left: dir * (el.firstElementChild?.offsetWidth + 20 || 360), behavior: "smooth" }); };
  return (
    <div className={"hc-group" + (active ? " is-on" : "")}>
      <div className="hc-group-head">
        <h3>{group.name}</h3>
        <div className="hc-arrows">
          <button type="button" onClick={() => by(-1)} aria-label={`Previous ${group.name} capability`}>←</button>
          <button type="button" onClick={() => by(1)} aria-label={`Next ${group.name} capability`}>→</button>
        </div>
      </div>
      <ul className="hc-snap hc-caps" ref={ref} aria-label={`${group.name} capabilities`} tabIndex={0}>
        {group.items.map((c) => (
          <li key={c.n}>
            <article className="hc-cap">
              <span className="hc-bignum" aria-hidden="true">{c.n}</span>
              <div className="hc-cap-art" aria-hidden="true"><CapArt kind={c.art} /></div>
              <h4>{c.title}</h4>
              <p className="hc-cap-head">{c.headline}</p>
              <ul className="hc-ticks">{c.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Capabilities() {
  const [on, setOn] = useState(0);
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);
  return (
    <section id="capabilities" className={"hc-light hc-capsec" + (live ? " is-tabbed" : "")} aria-labelledby="hci-cap-h">
      <div className="wrap"><Head2 id="hci-cap-h" eyebrow="Capabilities" title={CAPABILITIES.title} intro={CAPABILITIES.intro} /></div>
      <div className="wrap hc-grp-tabs-wrap">
        <div className="hc-tablist hc-grp-tabs" role="group" aria-label="Capability groups">
          {CAPABILITIES.groups.map((g, i) => <button key={g.name} type="button" aria-pressed={on === i} className={on === i ? "is-on" : ""} onClick={() => setOn(i)}>{g.name}</button>)}
        </div>
      </div>
      <div className="hc-capgroups">
        {CAPABILITIES.groups.map((g, i) => <Rail key={g.name} group={g} gi={i} active={on === i} />)}
      </div>
    </section>
  );
}

/** Sticky left rail + four tall stages. The rail stays pinned (CSS sticky, no scroll hijacking); the active stage follows the scroll. */
export function Delivery() {
  return (
    <section className="hc-dark hc-delivery" aria-labelledby="hci-del-h" data-delivery>
      <div className="wrap">
        <Head2 id="hci-del-h" eyebrow="Service offerings" title={OFFERINGS.title} intro={OFFERINGS.intro} light />
        <div className="hc-del-grid">
          <div className="hc-del-rail">
            <p className="hc-del-title">{OFFERINGS.stagesTitle}</p>
            <ol aria-hidden="true">{OFFERINGS.stages.map((s) => <li key={s.n} data-rail-item><span>{s.n}</span>{s.title}</li>)}</ol>
          </div>
          <ol className="hc-del-stages">
            {OFFERINGS.stages.map((s) => (
              <li key={s.n} data-stage-card>
                <p className="hc-step-n">Step {s.n}</p>
                <h3>{s.title}</h3>
                <p className="hc-del-desc">{s.description}</p>
                <h4>Key activities</h4>
                <ul className="hc-ticks on-dark">{s.activities.map((a) => <li key={a}>{a}</li>)}</ul>
                <p className="hc-outcome"><strong>Outcome:</strong> {s.outcome}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Accelerators() {
  return (
    <section className="hc-light hc-mist" aria-labelledby="hci-acc-h">
      <div className="wrap">
        <Head2 id="hci-acc-h" eyebrow="Accelerators" title={ACCELERATORS.title} intro={ACCELERATORS.intro} />
        <ul className="hc-acc">
          {ACCELERATORS.items.map((a, i) => (
            <li key={a.title} data-reveal>
              <span className="hc-bignum sm" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              <h4>Business challenge</h4>
              <p>{a.challenge}</p>
              <details className="hc-acc-more">
                <summary>Solution, key features and benefits</summary>
                <h4>Solution</h4><ul className="hc-ticks">{a.solution.map((x) => <li key={x}>{x}</li>)}</ul>
                <h4>Built with</h4><ul className="hc-chips light">{a.builtWith.map((x) => <li key={x}>{x}</li>)}</ul>
                <h4>Key features</h4><ul className="hc-ticks">{a.features.map((x) => <li key={x}>{x}</li>)}</ul>
                <h4>Benefits</h4><ul className="hc-ticks">{a.benefits.map((x) => <li key={x}>{x}</li>)}</ul>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
