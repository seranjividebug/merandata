// Sizes of the photos in public/images/healthcare/ (from manifest.json there). `widths` are the exported variants,
// `ratio` the pixel size of the widest one (reserves the space, so no layout shift), `focal` the CSS object-position.
export const IMAGES = {
  hero: { widths: [640, 1280, 1920, 2560], ratio: [2560, 1440], focal: "70% 55%" },
  cta: { widths: [640, 1280, 1920, 2560], ratio: [2560, 1439], focal: "55% 55%" },
  "data-centre": { widths: [640, 1280, 1920], ratio: [1920, 1080], focal: "55% 50%" },
  "clinician-tablet": { widths: [640, 1280, 1920], ratio: [1920, 1080], focal: "50% 40%" },
  pharmacy: { widths: [640, 1280, 1920], ratio: [1920, 1280], focal: "45% 40%" },
  "lab-automation": { widths: [640, 1280, 1920], ratio: [1920, 1280], focal: "50% 55%" },
  "team-review": { widths: [640, 1280, 1920], ratio: [1920, 1127], focal: "50% 40%" },
};
