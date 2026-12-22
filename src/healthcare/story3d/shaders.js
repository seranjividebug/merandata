// The particle system: every particle has three homes (around a source tile, on one of three streams, inside the hub)
// and the uniforms blend between them as the story advances. All motion is computed on the GPU.
// Particles are small (about 1-3 px on screen) and their colour is clamped below the bloom threshold, so they can't blow out.
export const particleVert = /* glsl */ `
attribute vec4 aSeed;
attribute vec3 aMisc;   // x tile index, y stream index, z pulse flag
attribute float aU;
uniform float uTime, uMixS, uMixH, uAlpha, uSize, uPx;
uniform vec3 uTiles[8];
uniform vec3 uColA, uColB, uColC;
varying vec3 vCol;
varying float vA;
void main() {
  float t = uTime;
  vec3 off = (aSeed.xyz - 0.5) * vec3(3.2, 2.2, 1.6);
  vec3 drift = vec3(sin(t * 0.3 + aSeed.w * 6.283), cos(t * 0.25 + aSeed.x * 6.283), sin(t * 0.2 + aSeed.y * 6.283)) * 0.3;
  vec3 A = uTiles[int(aMisc.x)] + off + drift;

  // streams: same curve as the faint tubes (axis along z, turned 0.6 rad about y like the tube group)
  float u = fract(aU + t * 0.03);
  float ang = aMisc.y * 2.0944 + u * 8.0;
  float r = mix(3.4, 0.5, smoothstep(0.0, 0.5, u));
  float jit = 1.0 - smoothstep(0.42, 0.58, u);
  vec3 B = vec3(cos(ang) * r, sin(ang) * r * 0.8, mix(4.5, -4.5, u));
  B += (aSeed.xyz - 0.5) * vec3(1.2, 1.2, 1.0) * jit;
  float cy = cos(-0.6), sy = sin(-0.6);
  B = vec3(B.x * cy + B.z * sy, B.y, -B.x * sy + B.z * cy);

  // hub: inside the glass cylinder (group at x -1, scale 1.15)
  float a2 = aSeed.x * 6.283 + t * (0.35 + aSeed.y * 0.3);
  float rr = 0.35 + aSeed.w * 1.45;
  float y = -2.2 + mod(aSeed.z * 4.4 + t * 0.5, 4.4);
  vec3 C = vec3(-1.0, 0.0, 0.0) + vec3(cos(a2) * rr, y, sin(a2) * rr) * 1.15;

  float m1 = smoothstep(0.0, 1.0, clamp(uMixS * 1.7 - aSeed.w * 0.7, 0.0, 1.0));
  float m2 = smoothstep(0.0, 1.0, clamp(uMixH * 1.7 - aSeed.z * 0.7, 0.0, 1.0));
  vec3 pos = mix(mix(A, B, m1), C, m2);
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  float px = uSize * (0.7 + aSeed.x * 0.6) * (1.0 + aMisc.z * 1.2) * uPx * (14.0 / -mv.z);
  gl_PointSize = clamp(px, 1.5 * uPx, 4.5 * uPx);
  vCol = mix(mix(uColA, uColB, aSeed.y), uColC, aMisc.z);
  float edge = smoothstep(0.0, 0.07, u) * (1.0 - smoothstep(0.93, 1.0, u));
  vA = uAlpha * (0.4 + 0.3 * aSeed.z) * mix(1.0, edge, m1 * (1.0 - m2));
}`;
export const particleFrag = /* glsl */ `
varying vec3 vCol;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d);
  gl_FragColor = vec4(min(vCol, vec3(0.7)), a * vA);
}`;
