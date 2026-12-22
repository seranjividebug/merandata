// The post-processing tone mapper (ACES filmic) darkens whatever the scene is cleared to, while the plain renderer path (quality tier 0)
// does not. To keep the background the same navy at every stage AND every quality tier, the clear colour used with post-processing is
// the inverse of that curve applied to the navy. Same maths as three.js's ACESFilmicToneMapping (exposure 1).
import * as THREE from "three";
const IN = [[0.59719, 0.35458, 0.04823], [0.076, 0.90834, 0.01566], [0.0284, 0.13383, 0.83777]];
const OUT = [[1.60475, -0.53108, -0.07367], [-0.10208, 1.10813, -0.00605], [-0.00327, -0.07276, 1.07602]];
const mul = (m, v) => m.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
const fit = (v) => (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081);
const aces = (c) => mul(OUT, mul(IN, c.map((x) => x / 0.6)).map(fit)).map((x) => Math.min(1, Math.max(0, x)));
const solve3 = (m, b) => {
  const d = (a) => a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
  const D = d(m) || 1e-12;
  return [0, 1, 2].map((k) => d(m.map((r, i) => r.map((x, j) => (j === k ? b[i] : x)))) / D);
};
/** The colour that, after ACES filmic tone mapping, comes out as `target` (a THREE.Color or CSS colour). */
export function preToneMapped(target) {
  const t = new THREE.Color(target); const goal = [t.r, t.g, t.b]; let c = goal.slice();
  for (let n = 0; n < 40; n++) {
    const f = aces(c).map((x, i) => x - goal[i]); const e = 1e-6;
    const J = [0, 1, 2].map((i) => [0, 1, 2].map((j) => { const d = c.slice(); d[j] += e; return (aces(d)[i] - aces(c)[i]) / e; }));
    const step = solve3(J, f); c = c.map((x, i) => Math.max(1e-6, x - step[i]));
  }
  return new THREE.Color(c[0], c[1], c[2]);
}
