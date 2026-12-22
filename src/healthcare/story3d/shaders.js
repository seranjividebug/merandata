// The particle system: every particle has three homes (around a source tile, on one of three streams, inside the hub)
// and the uniforms blend between them as the story advances. All motion is computed on the GPU.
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
  vec3 off = (aSeed.xyz - 0.5) * vec3(4.4, 3.0, 2.4);
  vec3 drift = vec3(sin(t * 0.3 + aSeed.w * 6.283), cos(t * 0.25 + aSeed.x * 6.283), sin(t * 0.2 + aSeed.y * 6.283)) * 0.5;
  vec3 A = uTiles[int(aMisc.x)] + off + drift;

  float u = fract(aU + t * 0.035);
  float ang = aMisc.y * 2.0944 + u * 10.0 + t * 0.2;
  float r = mix(3.4, 0.6, smoothstep(0.0, 0.5, u));
  float jit = 1.0 - smoothstep(0.42, 0.58, u);
  vec3 B = vec3(cos(ang) * r, sin(ang) * r * 0.75, mix(-13.0, -31.0, u));
  B += (aSeed.xyz - 0.5) * vec3(1.8, 1.8, 1.4) * jit * 1.5;
  B.xy += vec2(cos(ang + 1.571), sin(ang + 1.571)) * (aSeed.w - 0.5) * 0.2 * (1.0 - jit);

  float a2 = aSeed.x * 6.283 + t * (0.35 + aSeed.y * 0.3);
  float rr = 0.35 + aSeed.w * 1.55;
  float y = -2.3 + mod(aSeed.z * 4.6 + t * 0.5, 4.6);
  vec3 C = vec3(cos(a2) * rr, y, -36.0 + sin(a2) * rr);

  float m1 = smoothstep(0.0, 1.0, clamp(uMixS * 1.7 - aSeed.w * 0.7, 0.0, 1.0));
  float m2 = smoothstep(0.0, 1.0, clamp(uMixH * 1.7 - aSeed.z * 0.7, 0.0, 1.0));
  vec3 pos = mix(mix(A, B, m1), C, m2);
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.6 + aSeed.x * 0.8) * (1.0 + aMisc.z * 1.8) * uPx * (30.0 / -mv.z);
  vCol = mix(mix(uColA, uColB, aSeed.y), uColC, aMisc.z);
  float edge = smoothstep(0.0, 0.07, u) * (1.0 - smoothstep(0.93, 1.0, u));
  vA = uAlpha * (0.55 + 0.45 * aSeed.z) * mix(1.0, edge, m1 * (1.0 - m2));
}`;
export const particleFrag = /* glsl */ `
varying vec3 vCol;
varying float vA;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vCol * 1.5, a * a * vA);
}`;
