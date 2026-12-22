// Shared between the scroll code (GSAP, outside React) and the 3D scene: overall progress 0..1 through the pinned story,
// the smoothed value the scene actually uses, and whether the scene is on screen.
export const story3d = { p: 0, sp: 0, stage: 0, visible: false };
export const STAGES = 5;
