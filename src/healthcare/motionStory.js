// Scroll-driven parts: the pinned five-stage story (page 1) and the active stage of the delivery stepper (page 2).
// Everything is plain content in the HTML; these only add classes and animate transform/opacity through CSS.

/** Pinned story: the section is held for ~4 screens while the stages light up one by one. Desktop with a mouse only. */
export function storyMotion(gsap, ScrollTrigger, mm, root) {
  const sec = root.querySelector("[data-story]");
  if (!sec) return;
  mm.add("(min-width: 900px) and (hover: hover)", () => {
    const steps = gsap.utils.toArray("[data-step]", sec);
    const stages = gsap.utils.toArray(".stage", sec);
    const conns = gsap.utils.toArray(".conn", sec);
    const rail = sec.querySelector("[data-rail]");
    const n = steps.length;
    sec.classList.add("is-pinned");
    const paint = (p) => {
      const idx = Math.min(n - 1, Math.floor(p * n));
      steps.forEach((s, i) => { s.classList.toggle("is-active", i === idx); s.classList.toggle("is-on", i <= idx); });
      stages.forEach((s, i) => { s.classList.toggle("is-active", i === idx); s.classList.toggle("is-on", i <= idx); });
      conns.forEach((c, i) => c.classList.toggle("is-on", i < idx));
      if (rail) gsap.set(rail, { scaleX: Math.max(0.02, p) });
    };
    paint(0);
    const st = ScrollTrigger.create({ trigger: sec, start: "top top+=80", end: "+=" + n * 70 + "%", pin: sec.querySelector(".hc-story-pin"), anticipatePin: 1, scrub: true, onUpdate: (s) => paint(s.progress) });
    return () => { st.kill(); sec.classList.remove("is-pinned"); [...steps, ...stages, ...conns].forEach((e) => e.classList.remove("is-active", "is-on")); };
  });
}

/** Delivery stepper: the rail is CSS-sticky; this marks the stage that is crossing the middle of the screen. */
export function deliveryMotion(gsap, ScrollTrigger, mm, root) {
  const sec = root.querySelector("[data-delivery]");
  if (!sec) return;
  mm.add("(min-width: 900px)", () => {
    const cards = gsap.utils.toArray("[data-stage-card]", sec);
    const items = gsap.utils.toArray("[data-rail-item]", sec);
    sec.classList.add("is-stepper");
    const set = (i) => { cards.forEach((c, k) => c.classList.toggle("is-active", k === i)); items.forEach((c, k) => { c.classList.toggle("is-active", k === i); c.classList.toggle("is-done", k < i); }); };
    set(0);
    const sts = cards.map((c, i) => ScrollTrigger.create({ trigger: c, start: "top 55%", end: "bottom 55%", onToggle: (s) => { if (s.isActive) set(i); } }));
    return () => { sts.forEach((s) => s.kill()); sec.classList.remove("is-stepper"); [...cards, ...items].forEach((e) => e.classList.remove("is-active", "is-done")); };
  });
}
