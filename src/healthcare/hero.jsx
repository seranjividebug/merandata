// Healthcare heroes: the same structure as the /qlik hero (.qhero), with a soft-edged visual in the right column.
import { useEffect, useRef } from "react";
import { Photo } from "./kit";
import { IMAGES } from "./images";
import { HeroCard, PlatformPanel } from "./visuals";

const MAX_SHIFT = 1; // the CSS multiplies this by 6px at most

/** Mouse parallax (6px at most) on fine pointers; nothing under reduced motion. Moves CSS variables only. */
function useParallax(boxRef) {
  useEffect(() => {
    const box = boxRef.current;
    const sec = box && box.closest("section");
    if (!sec || !window.matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return undefined;
    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = sec.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
        box.style.setProperty("--mx", String(Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, x))));
        box.style.setProperty("--my", String(Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, y))));
      });
    };
    const rest = () => { box.style.setProperty("--mx", "0"); box.style.setProperty("--my", "0"); };
    sec.addEventListener("pointermove", move);
    sec.addEventListener("pointerleave", rest);
    return () => { cancelAnimationFrame(raf); sec.removeEventListener("pointermove", move); sec.removeEventListener("pointerleave", rest); };
  }, [boxRef]);
}

/** Industry page visual: the glowing data hub with the sample executive dashboard overlapping it. */
export function HubVisual() {
  const ref = useRef(null);
  useParallax(ref);
  const im = IMAGES["hero-hub"];
  return (
    <div className="hcv hcv--hub" ref={ref} aria-hidden="true">
      <div className="hcv-glow" />
      <div className="hcv-par hcv-par-hub"><div className="hcv-float hcv-hub"><Photo name="hero-hub" widths={im.widths} ratio={im.ratio} sizes="(min-width:1024px) 34vw, 80vw" eager /></div></div>
      <div className="hcv-par hcv-par-card"><div className="hcv-float hcv-card"><HeroCard /></div></div>
    </div>
  );
}

/** HC Insights visual: the platform panel on the same soft glow. */
export function PanelVisual({ labels, core }) {
  const ref = useRef(null);
  useParallax(ref);
  return (
    <div className="hcv hcv--panel" ref={ref} aria-hidden="true">
      <div className="hcv-glow" />
      <div className="hcv-par hcv-par-card"><div className="hcv-float hcv-panel"><PlatformPanel labels={labels} core={core} /></div></div>
    </div>
  );
}

/** The shared hero shell: breadcrumb (optional), eyebrow, H1, lede, buttons on the left; the visual on the right. */
export default function HcHeroShell({ id, crumbs, label, h1, sub, buttons, visual }) {
  return (
    <section className="qhero hc-qhero" data-hero aria-labelledby={id}>
      <div className="wrap">
        {crumbs}
        <div className="qhero-in qhero-in--wide">
          <div className="hc-qhero-copy">
            <div className="qeyebrow">{label}</div>
            <h1 id={id}>{h1}</h1>
            <p className="lede">{sub}</p>
            <div className="qhero-ctas">{buttons}</div>
          </div>
          {visual}
        </div>
      </div>
    </section>
  );
}
