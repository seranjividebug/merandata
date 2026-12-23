// /industries/healthcare/
import { useRef } from "react";
import { Head } from "vite-react-ssg";
import PageMeta from "../components/PageMeta";
import { HC_PATH, showProvenOutcomes } from "../data/healthcare";
import { IMG_DIR } from "../data/healthcare";
import { IMAGES } from "./images";
import { commonMotion, useFitVars, useScrollMotion } from "./kit";
import { problemMotion, snapMotion, story3dMotion } from "./motionStory";
import DataStory3D from "./story3d/DataStory3D";
import Leaders from "./leaders";
import { CtaBand, Engagement, HcTeaser, IndustryHero, ProblemBand, ProvenOutcomes, Trust } from "./sections";
import "./healthcare.css";

export default function HealthcareIndustryPage() {
  const root = useRef(null);
  useFitVars(root);
  useScrollMotion(root, (gsap, ST, mm, el) => { commonMotion(gsap, ST, mm, el); problemMotion(gsap, ST, mm, el); story3dMotion(gsap, ST, mm, el); snapMotion(gsap, ST, mm, el); });
  const w = IMAGES.hero.widths;
  const set = (ext) => w.map((x) => `${IMG_DIR}hero-${x}.${ext} ${x}w`).join(", ");
  return (
    <div className="hc" ref={root}>
      <PageMeta path={HC_PATH} />
      <Head><link rel="preload" as="image" type="image/avif" imageSrcSet={set("avif")} imageSizes="(max-width:700px) 450vw, 100vw" fetchpriority="high" /></Head>
      <IndustryHero />
      <ProblemBand />
      <DataStory3D />
      <Leaders />
      <HcTeaser />
      {showProvenOutcomes && <ProvenOutcomes />}
      <Engagement />
      <Trust />
      <CtaBand />
    </div>
  );
}
