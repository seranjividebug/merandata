import { story3d } from "./story3d/state";
import { headH } from "./kit";

// Scroll-driven parts: the pinned five-stage story (page 1) and the active stage of the delivery stepper (page 2).
// Everything is plain content in the HTML; these only add classes and animate transform/opacity through CSS.

/**
 * "The problem": on desktop the section is pinned and four cards stack up one by one (each new card slides up over the last,
 * which scales down and dims), then the four small visuals pull together into one node. Under 1024px (or with touch) the
 * cards are a swipe rail (CSS scroll-snap); here we only play each card's visual when it comes into view and track the dots.
 * Only transform and opacity are animated. Reduced motion never gets here: the cards stay a static grid in their final state.
 */
export function problemMotion(gsap, ScrollTrigger, mm, root) {
  const sec = root.querySelector("[data-problem]");
  if (!sec) return;
  const cards = gsap.utils.toArray("[data-pcard]", sec);
  const dims = cards.map((c) => c.querySelector(".hc-pcard-dim"));
  const play = (c) => c.classList.add("is-play");
  const rail = sec.querySelector("[data-rail]");
  const btns = gsap.utils.toArray("[data-rail-btn]", sec);
  const names = gsap.utils.toArray("[data-rail-name]", sec);
  // one place that draws the rail: f = how far the line is filled (0..1), i = the active problem
  const paint = (i, f) => {
    rail.style.setProperty("--f", f.toFixed(4));
    btns.forEach((b, k) => { b.classList.toggle("is-done", k < i); b.classList.toggle("is-active", k === i); if (k === i) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    names.forEach((n, k) => n.classList.toggle("is-on", k === Math.min(i, names.length - 1)));
  };

  mm.add("(min-width: 1024px) and (hover: hover)", () => {
    const pin = sec.querySelector(".hc-prob-pin");
    const end = sec.querySelector("[data-prob-end]");
    const nodes = gsap.utils.toArray(".hn", end);
    const L = 1.2; // timeline units between two cards
    sec.classList.add("is-stack");
    gsap.set(cards.slice(1), { yPercent: 112, opacity: 0 });
    gsap.set(end, { opacity: 0 });
    gsap.set(end.querySelectorAll(".ln-h,.core"), { opacity: 0 });
    gsap.set(end.querySelector("p"), { opacity: 0, y: 14 });
    const first = ScrollTrigger.create({ trigger: sec, start: "top 70%", once: true, onEnter: () => play(cards[0]) });
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    for (let i = 1; i < cards.length; i++) {
      const t = L * i - 0.8;
      tl.to(cards[i], { yPercent: 0, duration: 0.8 }, t);
      tl.to(cards[i], { opacity: 1, duration: 0.2, ease: "none" }, t);
      for (let j = 0; j < i; j++) {
        const d = i - j;
        tl.to(cards[j], { y: -22 * d, scale: 1 - 0.05 * d, duration: 0.8 }, t);
        tl.to(dims[j], { opacity: Math.min(0.62, 0.24 * d), duration: 0.8, ease: "none" }, t);
      }
      tl.call(play, [cards[i]], t + 0.5);
    }
    const H = L * (cards.length - 1) + 0.5;
    tl.to(cards, { opacity: 0, duration: 0.5, ease: "none" }, H);
    tl.to(end, { opacity: 1, duration: 0.4, ease: "none" }, H + 0.1);
    nodes.forEach((n) => tl.fromTo(n, { x: Number(n.dataset.sx), y: Number(n.dataset.sy) }, { x: 0, y: 0, duration: 1, ease: "power2.inOut" }, H + 0.1));
    tl.to(end.querySelectorAll(".ln-h,.core"), { opacity: 1, duration: 0.5, ease: "none" }, H + 0.8);
    tl.to(end.querySelector("p"), { opacity: 1, y: 0, duration: 0.6 }, H + 1);
    tl.to({}, { duration: 0.5 }); // hold the finished picture for a beat
    // The rail reads the same timeline as the cards: card i is fully in at t = L*i (it slides during the 0.8 before), so the line
    // reaches icon i exactly then, and the active icon is the card that has more than half arrived.
    const N = cards.length, SLIDE = 0.8;
    const fillAt = (t) => { let f = 0; for (let i = 1; i < N; i++) f += Math.min(1, Math.max(0, (t - (L * i - SLIDE)) / SLIDE)); return f / (N - 1); };
    const activeAt = (t) => { let a = 0; for (let i = 1; i < N; i++) if (t >= L * i - SLIDE / 2) a = i; return a; };
    sec.__snapFrac = [...cards.map((_, i) => (L * i) / tl.duration()), (H + 1.2) / tl.duration()];
    let shown = -1;
    rail.classList.remove("is-glow");
    const draw = () => {
      const t = tl.time(), i = activeAt(t), f = fillAt(t), merged = t >= H + 0.1;
      if (i !== shown) shown = i;
      paint(merged ? N : i, f);
      rail.classList.toggle("is-glow", merged);
    };
    const go = (e) => {
      const b = e.target.closest("[data-rail-btn]"); if (!b) return;
      const i = btns.indexOf(b); if (i < 0) return;
      window.scrollTo({ top: st.start + (st.end - st.start) * ((L * i) / tl.duration()), behavior: "smooth" });
    };
    rail.addEventListener("click", go);
    sec.classList.add("is-rail");
    const st = ScrollTrigger.create({
      trigger: sec, start: () => "top top+=" + headH(), end: () => "+=" + Math.round(window.innerHeight * 3.8), pin, anticipatePin: 1, scrub: 0.5, animation: tl, invalidateOnRefresh: true,
      onUpdate: draw,
    });
    draw();
    return () => {
      rail.removeEventListener("click", go);
      st.kill(); first.kill(); tl.kill();
      sec.classList.remove("is-stack", "is-rail"); delete sec.__snapFrac;
      gsap.set([...cards, ...dims, end, ...nodes, ...end.querySelectorAll(".ln-h,.core,p")], { clearProps: "all" });
      rail.classList.remove("is-glow"); paint(0, 0);
    };
  });

  mm.add("(max-width: 1023px), (hover: none)", () => {
    // swipe rail: the icon rail follows whichever card is in view and scrolls the cards when an icon is tapped
    sec.classList.add("is-rail", "is-swipe");
    const n = cards.length;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        play(en.target);
        const i = cards.indexOf(en.target);
        paint(i, i / (n - 1));
      });
    }, { threshold: 0.6 });
    cards.forEach((c) => io.observe(c));
    const tap = (e) => {
      const b = e.target.closest("[data-rail-btn]"); const i = b ? btns.indexOf(b) : -1; if (i < 0) return;
      cards[i].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    };
    rail.addEventListener("click", tap);
    paint(0, 0);
    return () => { io.disconnect(); rail.removeEventListener("click", tap); sec.classList.remove("is-rail", "is-swipe"); };
  });
}

/**
 * "How it works": the section is pinned (about 5 screens on desktop, 3 on phones) and the scroll position drives the 3D scene
 * (via the shared story3d state) and the stage text. The scene itself only reads the numbers; nothing here touches WebGL.
 */
export function story3dMotion(gsap, ScrollTrigger, mm, root) {
  const sec = root.querySelector("[data-story3d]");
  if (!sec) return;
  const steps = gsap.utils.toArray("[data-step]", sec), rail = gsap.utils.toArray(".hc3d-rail [data-rail-btn]", sec), railEl = sec.querySelector(".hc3d-rail"), posters = gsap.utils.toArray(".hc3d-posters [data-poster]", sec);
  const setStage = (i) => {
    sec.dataset.stage = i; story3d.stage = i;
    steps.forEach((s, k) => s.classList.toggle("is-active", k === i));
    rail.forEach((s, k) => { s.classList.toggle("is-active", k === i); s.classList.toggle("is-done", k < i); });
    posters.forEach((s, k) => s.classList.toggle("is-on", k === i));
  };
  const pin = (screens) => {
    let cur = -1;
    sec.classList.add("is-pinned3d"); setStage(0); story3d.p = 0; story3d.sp = 0; cur = 0;
    const st = ScrollTrigger.create({
      trigger: sec, start: () => "top top+=" + headH(), end: () => "+=" + Math.round(window.innerHeight * screens), pin: sec.querySelector(".hc3d-pin"), anticipatePin: 1, scrub: true, invalidateOnRefresh: true,
      onUpdate: (s) => {
        story3d.p = s.progress; sec.style.setProperty("--p", s.progress.toFixed(4));
        // the line reaches icon i exactly when stage i starts (stage i = progress i/5)
        railEl?.style.setProperty("--f", Math.min(1, (s.progress * steps.length) / Math.max(1, steps.length - 1)).toFixed(4));
        const i = Math.min(steps.length - 1, Math.floor(s.progress * steps.length));
        if (i !== cur) { cur = i; setStage(i); }
      },
    });
    return () => {
      st.kill(); sec.classList.remove("is-pinned3d"); sec.style.removeProperty("--p"); railEl?.style.setProperty("--f", "0"); story3d.p = 0; story3d.sp = 0;
      steps.forEach((s, k) => s.classList.toggle("is-active", k === 0)); rail.forEach((s) => s.classList.remove("is-active", "is-done")); posters.forEach((s) => s.classList.remove("is-on"));
    };
  };
  mm.add("(min-width: 1024px)", () => pin(5));
  mm.add("(max-width: 1023px)", () => pin(3));
}

/** Delivery stepper: the rail is CSS-sticky; this marks the stage that is crossing the middle of the screen. */
export function deliveryMotion(gsap, ScrollTrigger, mm, root) {
  const sec = root.querySelector("[data-delivery]");
  if (!sec) return;
  // desktop: the section pins for four steps and shows one stage at a time, so it always fits one screen
  mm.add("(min-width: 1024px) and (min-height: 480px)", () => {
    const cards = gsap.utils.toArray("[data-stage-card]", sec);
    const items = gsap.utils.toArray("[data-rail-item]", sec);
    const n = cards.length;
    sec.classList.add("is-stepper", "is-pindel");
    const set = (i) => { cards.forEach((c, k) => c.classList.toggle("is-active", k === i)); items.forEach((c, k) => { c.classList.toggle("is-active", k === i); c.classList.toggle("is-done", k < i); }); };
    set(0);
    const st = ScrollTrigger.create({
      trigger: sec, start: () => "top top+=" + headH(), end: () => "+=" + Math.round(window.innerHeight * 0.8 * n), pin: true, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: (self) => set(Math.min(n - 1, Math.floor(self.progress * n))),
    });
    return () => { st.kill(); sec.classList.remove("is-stepper", "is-pindel"); [...cards, ...items].forEach((e) => e.classList.remove("is-active", "is-done")); };
  });
}

/**
 * Gentle snap: when scrolling stops near the start of a section (or a stage inside a pinned one) it settles there.
 * Far from any point it does nothing, so scrolling never feels locked. Off for reduced motion, touch-sized and short windows.
 */
export function snapMotion(gsap, ScrollTrigger, mm, root) {
  mm.add("(min-width: 1024px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)", () => {
    let pts = [];
    const build = () => {
      const hh = headH(), list = [];
      root.querySelectorAll(":scope > section, :scope > .pin-spacer > section").forEach((sec) => {
        const pinned = ScrollTrigger.getAll().find((t) => t.pin && (t.pin === sec || sec.contains(t.pin) || t.pin.contains(sec)));
        if (!pinned) { list.push(sec.getBoundingClientRect().top + window.scrollY - hh); return; }
        if (sec.__snapFrac) { sec.__snapFrac.forEach((fr) => list.push(pinned.start + (pinned.end - pinned.start) * fr)); return; }
        const n = sec.matches("[data-delivery]") ? 4 : 5, mid = sec.matches("[data-delivery]");
        for (let k = 0; k < n; k++) list.push(pinned.start + (pinned.end - pinned.start) * (mid ? (k + 0.5) / n : k / (n - 1)));
      });
      pts = list.sort((a, b) => a - b);
    };
    const st = ScrollTrigger.create({
      start: 0, end: "max",
      snap: {
        snapTo: (v) => {
          const max = ScrollTrigger.maxScroll(window); if (!pts.length || !max) return v;
          const px = v * max; let best = pts[0];
          for (const p of pts) if (Math.abs(p - px) < Math.abs(best - px)) best = p;
          return Math.abs(best - px) > window.innerHeight * 0.4 ? v : Math.min(best, max) / max;
        },
        duration: { min: 0.25, max: 0.6 }, delay: 0.12, ease: "power2.inOut",
      },
    });
    ScrollTrigger.addEventListener("refresh", build); build();
    return () => { ScrollTrigger.removeEventListener("refresh", build); st.kill(); };
  });
}
