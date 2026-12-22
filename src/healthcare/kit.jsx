// Small shared pieces for the healthcare pages: client-only text, photos, and the scroll engine (GSAP + Lenis).
import { useEffect, useState } from "react";
import { IMG_DIR } from "../data/healthcare";

/** Renders its children only in the browser. Used for the sample numbers and labels inside decorative visuals,
 *  so they never end up in the prerendered HTML as if they were page content. */
export function ClientOnly({ children }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(true), []);
  return on ? children : null;
}

/** Decorative SVG text: client-only and hidden from assistive tech (the whole visual is aria-hidden). */
export const T = ({ children, ...p }) => <ClientOnly><text {...p}>{children}</text></ClientOnly>;

/**
 * <picture> for a photo in public/images/healthcare/ (files `<name>-<width>.avif|webp`, see manifest.json).
 * `ratio` is [width, height] of the file and sets the reserved space; below-the-fold photos load lazily.
 */
export function Photo({ name, widths, ratio, sizes = "100vw", alt = "", eager = false, className, style }) {
  const set = (ext) => widths.map((w) => `${IMG_DIR}${name}-${w}.${ext} ${w}w`).join(", ");
  const last = widths[widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${IMG_DIR}${name}-${last}.webp`} srcSet={set("webp")} sizes={sizes} alt={alt}
        width={ratio[0]} height={ratio[1]} className={className} style={style}
        loading={eager ? "eager" : "lazy"} decoding={eager ? "sync" : "async"} fetchpriority={eager ? "high" : undefined}
      />
    </picture>
  );
}

const canMotion = () =>
  typeof window !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Starts smooth scrolling (Lenis) and scroll-driven animation (GSAP ScrollTrigger) for one page, then undoes both on leave.
 * `setup(gsap, ScrollTrigger, mm, root)` registers the animations inside a gsap.matchMedia() context `mm`:
 *   mm.add("(min-width: 900px) and (hover: hover)", () => { ... })   desktop, pinned and parallax
 *   mm.add("(max-width: 899px), (hover: none)", () => { ... })      phones and tablets: no pinning
 * Under prefers-reduced-motion nothing is loaded and all content stays visible and static.
 * Only transform and opacity are animated. The libraries load after hydration, in their own chunk.
 */
/** Real height of the sticky header, as --hc-head on the page root (sections are sized to the screen below it). */
export const headH = () => Math.round(document.querySelector(".header")?.getBoundingClientRect().height || 81);
export function useFitVars(rootRef) {
  useEffect(() => {
    const root = rootRef.current, header = document.querySelector(".header");
    if (!root || !header) return undefined;
    const set = () => root.style.setProperty("--hc-head", headH() + "px");
    set();
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(set) : null;
    ro?.observe(header); window.addEventListener("resize", set);
    return () => { ro?.disconnect(); window.removeEventListener("resize", set); };
  }, [rootRef]);
}

export function useScrollMotion(rootRef, setup) {
  useEffect(() => {
    if (!canMotion() || !rootRef.current) return undefined;
    let cancelled = false;
    let cleanup = () => {};
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"), import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true }); // iOS Safari: the address bar must not re-measure pinned sections
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      let lenis = null;
      let tick = null;
      if (fine) { // inertia scrolling on mouse and trackpad only; touch keeps the native, GPU-driven scroll
        lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
        lenis.on("scroll", ScrollTrigger.update);
        tick = (t) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }
      const root = rootRef.current;
      const mm = gsap.matchMedia();
      setup(gsap, ScrollTrigger, mm, root);
      root.classList.add("is-motion");
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      cleanup = () => {
        window.removeEventListener("load", refresh);
        root.classList.remove("is-motion");
        mm.revert();
        if (tick) gsap.ticker.remove(tick);
        lenis?.destroy();
        ScrollTrigger.getAll().forEach((s) => s.kill());
      };
    })();
    return () => { cancelled = true; cleanup(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** The animations shared by both pages: section reveals, hero zoom and parallax. */
export function commonMotion(gsap, ScrollTrigger, mm, root) {
  const q = (s) => gsap.utils.toArray(s, root);
  mm.add("(min-width: 900px) and (hover: hover)", () => {
    const zoom = root.querySelector("[data-zoom]");
    if (zoom) gsap.to(zoom, { scale: 1.12, ease: "none", scrollTrigger: { trigger: zoom.closest("section"), start: "top top", end: "bottom top", scrub: true } });
    q("[data-parallax]").forEach((el) => gsap.to(el, { yPercent: Number(el.dataset.parallax) || -8, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom top", scrub: true } }));
  });
  mm.add("(min-width: 0px)", () => {
    q("[data-reveal]").forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    q(".viz").forEach((v) => ScrollTrigger.create({ trigger: v, start: "top 92%", once: true, onEnter: () => v.classList.add("is-in") }));
  });
}
