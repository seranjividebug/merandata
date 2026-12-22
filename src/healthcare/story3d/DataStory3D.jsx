// "How it works": the pinned 3D fly-through. All five stage texts are plain HTML (so they are in the prerendered page and
// readable without WebGL). The scene loads when the section is near the viewport; until then (and wherever WebGL or
// a fast enough device is missing) a pre-rendered poster per stage is shown instead.
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { IMG_DIR, STORY } from "../../data/healthcare";
import { story3d } from "./state";
import IconRail from "../iconRail";

const STAGE_ICONS = ["sources", "merge", "hub", "cube", "bars"];

const Scene = lazy(() => import("./StoryScene"));
const SLUGS = ["sources", "integration", "hub", "model", "analytics"];
const POSTER = { w: 1280, h: 720, widths: [640, 1280] };
const REDUCED = "(prefers-reduced-motion: reduce)";

function Poster({ i, className, eager }) {
  const base = `${IMG_DIR}story-0${i + 1}-${SLUGS[i]}`;
  const set = (ext) => POSTER.widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className={className} data-poster={i}>
      <source type="image/avif" srcSet={set("avif")} sizes="100vw" />
      <source type="image/webp" srcSet={set("webp")} sizes="100vw" />
      <img src={`${base}-1280.webp`} srcSet={set("webp")} sizes="100vw" alt="" width={POSTER.w} height={POSTER.h} loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}

/** WebGL available, not data-saver, and not an obviously weak device. */
function canRun3D() {
  if (typeof window === "undefined" || window.matchMedia(REDUCED).matches) return false;
  const nav = navigator;
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency || 8) < 4 || (nav.deviceMemory || 8) < 3) return false;
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
}

export default function DataStory3D() {
  const ref = useRef(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    if (!canRun3D()) return undefined;
    setMobile(window.matchMedia("(max-width: 1023px)").matches);
    const near = new IntersectionObserver(([en]) => { if (en.isIntersecting) { setLoad(true); near.disconnect(); } }, { rootMargin: "150% 0px" });
    const on = new IntersectionObserver(([en]) => { story3d.visible = en.isIntersecting; setActive(en.isIntersecting); });
    near.observe(ref.current); on.observe(ref.current);
    return () => { near.disconnect(); on.disconnect(); story3d.visible = false; };
  }, []);

  return (
    <section ref={ref} className="hc3d" data-ready={ready ? "true" : undefined} aria-labelledby="hc-story-h" data-story data-story3d data-stage="0">
      <div className="hc3d-pin">
        <div className="hc3d-stage" aria-hidden="true">
          <div className="hc3d-posters">{SLUGS.map((s, i) => <Poster key={s} i={i} eager={i === 0} />)}</div>
          <div className="hc3d-canvas">{load && <Suspense fallback={null}><Scene mobile={mobile} active={active} onReady={() => setReady(true)} /></Suspense>}</div>
          <div className="hc3d-shade" />
        </div>
        <div className="wrap hc3d-wrap">
          <div className="hc3d-panel">
            <div className="hc3d-head">
              <p className="hc-eyebrow on-dark">How it works</p>
              <h2 id="hc-story-h">{STORY.title}</h2>
              <p className="hc3d-intro">{STORY.intro}</p>
            </div>
            <div className="hc3d-body">
              <ol className="hc3d-list">
                {STORY.stages.map((s, i) => (
                  <li key={s.id} data-step className={i === 0 ? "is-active" : undefined}>
                    <span className="hc3d-n">{s.n}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                      <ul className="hc-chips" aria-label={s.title + " details"}>{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                    </div>
                    <Poster i={i} className="hc3d-li-poster" />
                  </li>
                ))}
              </ol>
              <IconRail vertical onDark small className="hc3d-rail" active={0} items={STORY.stages.map((s, i) => ({ label: s.name || s.title || s.id, icon: STAGE_ICONS[i] }))} />
            </div>
          </div>
        </div>
        <p className="sr">A looping 3D animation shows the five stages above: data sources, integration, the data hub, the semantic model and analytics dashboards.</p>
      </div>
    </section>
  );
}
