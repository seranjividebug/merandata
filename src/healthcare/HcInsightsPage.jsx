// /solutions/hc-insights/
import { useRef } from "react";
import { Head } from "vite-react-ssg";
import PageMeta from "../components/PageMeta";
import { HC_CTA, HC_INSIGHTS_PATH, IMG_DIR, showAccelerators, showProvenOutcomes } from "../data/healthcare";
import { IMAGES } from "./images";
import { commonMotion, useFitVars, useScrollMotion } from "./kit";
import { deliveryMotion, snapMotion } from "./motionStory";
import { Accelerators, Capabilities, Delivery, HcHero } from "./hcSections";
import { CtaBand, ProvenOutcomes } from "./sections";
import "./healthcare.css";

export default function HcInsightsPage() {
  const root = useRef(null);
  useFitVars(root);
  useScrollMotion(root, (gsap, ST, mm, el) => { commonMotion(gsap, ST, mm, el); deliveryMotion(gsap, ST, mm, el); snapMotion(gsap, ST, mm, el); });
  const w = IMAGES["data-centre"].widths;
  const set = (ext) => w.map((x) => `${IMG_DIR}data-centre-${x}.${ext} ${x}w`).join(", ");
  return (
    <div className="hc" ref={root}>
      <PageMeta path={HC_INSIGHTS_PATH} />
      <Head><link rel="preload" as="image" type="image/avif" imageSrcSet={set("avif")} imageSizes="100vw" fetchpriority="high" /></Head>
      <HcHero />
      <Capabilities />
      <Delivery />
      {showAccelerators && <Accelerators />}
      {showProvenOutcomes && <ProvenOutcomes />}
      <CtaBand copy={HC_CTA} image="team-review" />
    </div>
  );
}
