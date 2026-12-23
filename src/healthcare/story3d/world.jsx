// The scene objects. One composition per stage, all centred on the origin inside a sphere of about radius 5, so the camera can
// frame every stage the same way. Each stage fades and scales out completely (and is hidden) before the next one comes in.
// Everything reads story3d.sp (smoothed scroll progress 0..1) every frame, so scrolling back reverses it.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { drawDashboard, drawTag, drawTileArt } from "./canvasArt";
import { particleFrag, particleVert } from "./shaders";
import { story3d } from "./state";

const clamp = (x) => Math.min(1, Math.max(0, x));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const sstep = (x) => x * x * (3 - 2 * x);
const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })();

// Stage i is on screen from i/5 to (i+1)/5. Its objects fade out just before the boundary and the next stage's come in just after.
const B = [0.2, 0.4, 0.6, 0.8];
const WIN = 0.045;
export const stageW = (p, i) => (i === 0 ? 1 : sstep(seg(p, B[i - 1], B[i - 1] + WIN))) * (i === 4 ? 1 : 1 - sstep(seg(p, B[i] - WIN, B[i])));

export const TILES = [
  { kind: "patients", label: "Patients", pos: [-3.3, 2.3, 0.4] }, { kind: "providers", label: "Providers", pos: [0, 2.7, -0.6] },
  { kind: "drugs", label: "Drugs", pos: [3.3, 2.1, 0.2] }, { kind: "vaccines", label: "Vaccines", pos: [-3.7, -0.2, -0.4] },
  { kind: "payroll", label: "Payroll", pos: [0.1, 0.1, 0.9] }, { kind: "scripts", label: "Scripts", pos: [3.6, -0.3, -0.5] },
  { kind: "finance", label: "Finance", pos: [-1.8, -2.5, 0.2] }, { kind: "hr", label: "HR", pos: [1.9, -2.6, -0.2] },
];

function roundedRect(w, h, r) {
  const s = new THREE.Shape(); const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
const canvasTex = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { c, t }; };
/** A colour brighter than 1.0 on purpose: only these few glow elements pass the bloom threshold. */
const glow = (hex, k) => new THREE.Color(hex).multiplyScalar(k);

/** Clean glass: a translucent physical material with a clearcoat and reflections (no refraction, so nothing looks blotchy). */
function Glass({ tk, tint = tk.indigo, opacity = 0.4, side }) {
  return <meshPhysicalMaterial color={tint} transparent opacity={opacity} roughness={0.12} metalness={0.05} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.4} depthWrite={false} side={side} />;
}

/** One stage: shows only while its window is open, scales 0.86 -> 1, and fades every material with it. Hidden (visible=false) when done. */
function Stage({ i, fit = 1, pos = [0, 0, 0], rotY = 0, children }) {
  const g = useRef(); const mats = useRef(null);
  useFrame(() => {
    const grp = g.current; const w = stageW(story3d.sp, i);
    grp.visible = w > 0.004; if (!grp.visible) return;
    grp.scale.setScalar(fit * (0.86 + 0.14 * w));
    if (!mats.current) {
      mats.current = [];
      grp.traverse((o) => { const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => { if (!mats.current.includes(x)) { x.userData.b0 = x.opacity; x.userData.t0 = x.transparent; mats.current.push(x); } }); });
    }
    const done = w > 0.995;
    mats.current.forEach((m) => { m.transparent = done ? m.userData.t0 : true; m.opacity = m.userData.b0 * w; });
  });
  return <group ref={g} position={pos} rotation={[0, rotY, 0]} visible={i === 0}>{children}</group>;
}

/** A soft glow behind the active object. Constant, so the background never changes brightness between stages. */
export function BackGlow({ tk }) {
  const tex = useMemo(() => {
    const { c, t } = canvasTex(256, 256); const x = c.getContext("2d"); const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "rgba(255,255,255,.55)"); gr.addColorStop(0.5, "rgba(255,255,255,.16)"); gr.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); t.needsUpdate = true; return t;
  }, []);
  return <sprite position={[0, 0, -4]} scale={[20, 20, 1]}><spriteMaterial map={tex} color={tk.plum2} transparent opacity={0.3} depthWrite={false} /></sprite>;
}

/* 01  eight floating glass tiles, each with a line icon */
function Tiles({ tk }) {
  const refs = useRef([]);
  const geo = useMemo(() => new THREE.ExtrudeGeometry(roundedRect(2.5, 1.7, 0.2), { depth: 0.12, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 10 }).translate(0, 0, -0.06), []);
  const tex = useMemo(() => TILES.map((t) => { const { c, t: tx } = canvasTex(640, 434); drawTileArt(c, t.kind, t.label, tk); tx.needsUpdate = true; return tx; }), [tk]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((g, i) => {
      if (!g) return; const b = TILES[i].pos;
      g.position.set(b[0], b[1] + Math.sin(t * 0.5 + i) * 0.1, b[2] + Math.sin(t * 0.3 + i * 2) * 0.08);
      g.rotation.set(Math.sin(t * 0.22 + i) * 0.05, Math.cos(t * 0.2 + i) * 0.07 + (b[0] > 0 ? -0.14 : 0.14), 0);
    });
  });
  return TILES.map((t, i) => (
    <group key={t.kind} ref={(el) => (refs.current[i] = el)}>
      <mesh geometry={geo}><Glass tk={tk} tint={tk.navy2} opacity={0.62} /></mesh>
      <mesh position={[0, 0, 0.1]}><planeGeometry args={[2.3, 1.56]} /><meshBasicMaterial map={tex[i]} color="#cfcfcf" transparent depthWrite={false} /></mesh>
    </group>
  ));
}

/* 01-03  the particles */
export function Particles({ tk, count }) {
  const mat = useRef(); const pts = useRef();
  const { geometry, uniforms } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const seed = new Float32Array(count * 4), misc = new Float32Array(count * 3), u = new Float32Array(count), pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 4; k++) seed[i * 4 + k] = rnd();
      misc[i * 3] = Math.floor(rnd() * 8); misc[i * 3 + 1] = Math.floor(rnd() * 3); misc[i * 3 + 2] = rnd() < 0.03 ? 1 : 0; u[i] = rnd();
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4));
    g.setAttribute("aMisc", new THREE.BufferAttribute(misc, 3)); g.setAttribute("aU", new THREE.BufferAttribute(u, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 12);
    return { geometry: g, uniforms: {
      uTime: { value: 0 }, uMixS: { value: 0 }, uMixH: { value: 0 }, uAlpha: { value: 1 }, uSize: { value: 2 }, uPx: { value: Math.min(window.devicePixelRatio, 1.5) },
      uTiles: { value: TILES.map((t) => new THREE.Vector3(...t.pos)) },
      uColA: { value: new THREE.Color(tk.onDark) }, uColB: { value: new THREE.Color(tk.orchid).lerp(new THREE.Color(tk.onDark), 0.45) }, uColC: { value: new THREE.Color(tk.rose) },
    } };
  }, [count, tk]);
  useFrame(({ clock }) => {
    const p = story3d.sp, u = mat.current.uniforms;
    u.uTime.value = clock.elapsedTime; u.uMixS.value = seg(p, 0.2, 0.27); u.uMixH.value = seg(p, 0.4, 0.47);
    u.uAlpha.value = 1 - sstep(seg(p, 0.555, 0.6)); pts.current.visible = u.uAlpha.value > 0.01;
  });
  return <points ref={pts} geometry={geometry} frustumCulled={false}><shaderMaterial ref={mat} vertexShader={particleVert} fragmentShader={particleFrag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points>;
}

/* 02  three clean streams funnel through one gate ring, then run on as a single line */
const GATE_Z = -0.9;
function Streams({ tk }) {
  const ring = useRef(); const ring2 = useRef(); const dots = useRef([]);
  const curves = useMemo(() => [0, 1, 2].map((k) => {
    const pts = []; const a = k * 2.0944 + 0.5;
    for (let i = 0; i <= 40; i++) {
      const u = i / 40; const m = Math.min(1, u / 0.6); const r = 2.6 * (1 - m * m * (3 - 2 * m));
      pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r * 0.8, THREE.MathUtils.lerp(4.5, -4.5, u)));
    }
    return new THREE.CatmullRomCurve3(pts);
  }), []);
  const tubes = useMemo(() => curves.map((c) => new THREE.TubeGeometry(c, 80, 0.04, 8, false)), [curves]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    ring.current.scale.setScalar(1 + Math.sin(t * 2) * 0.015); ring2.current.rotation.z = t * 0.3;
    dots.current.forEach((m, i) => { if (!m) return; m.position.copy(curves[i % 3].getPoint((t * 0.12 + Math.floor(i / 3) / 3) % 1)); });
  });
  return (
    <>
      {tubes.map((g, i) => <mesh key={i} geometry={g}><meshBasicMaterial color={tk.onDark} transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>)}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <mesh key={i} ref={(el) => (dots.current[i] = el)}><sphereGeometry args={[0.1, 12, 12]} /><meshBasicMaterial color={glow(tk.onDark, 1.9)} toneMapped={false} /></mesh>)}
      <mesh ref={ring} position={[0, 0, GATE_Z]}><torusGeometry args={[1.1, 0.06, 16, 96]} /><meshBasicMaterial color={glow(tk.onDark, 1.9)} toneMapped={false} /></mesh>
      <mesh ref={ring2} position={[0, 0, GATE_Z]}><torusGeometry args={[1.5, 0.025, 8, 96]} /><meshBasicMaterial color={glow(tk.rose, 1.7)} transparent opacity={0.8} toneMapped={false} /></mesh>
    </>
  );
}

/* 03  the hub: a glass cylinder with Bronze / Silver / Gold layers filling with light */
function Hub({ tk }) {
  const layers = useRef([]); const base = useRef();
  const cols = [tk.orchid, tk.onDark, tk.rose];
  const tagTex = useMemo(() => ["Bronze", "Silver", "Gold"].map((l, i) => { const { c, t } = canvasTex(320, 100); drawTag(c, l, cols[i], tk); t.needsUpdate = true; return t; }), [tk]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(({ clock }) => {
    const p = story3d.sp, t = clock.elapsedTime;
    layers.current.forEach((m, i) => { if (!m) return; const f = sstep(seg(p, 0.43 + i * 0.045, 0.49 + i * 0.045)); m.scale.y = 0.03 + f * 0.97; m.material.emissiveIntensity = 0.35 + f * 0.45 + Math.sin(t * 1.4 + i) * 0.08; });
    base.current.rotation.z = t * 0.25;
  });
  return (
    <>
      <mesh><cylinderGeometry args={[2.2, 2.2, 5, 64, 1, true]} /><Glass tk={tk} tint={tk.plum2} opacity={0.2} side={THREE.DoubleSide} /></mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(el) => (layers.current[i] = el)} position={[0, -1.55 + i * 1.55, 0]}>
          <cylinderGeometry args={[1.7, 1.7, 1.3, 48]} /><meshStandardMaterial color={tk.navy2} emissive={cols[i]} emissiveIntensity={0.5} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, 2.5, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.2, 0.05, 12, 80]} /><meshBasicMaterial color={glow(tk.onDark, 1.9)} toneMapped={false} /></mesh>
      <mesh ref={base} position={[0, -2.55, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.7, 0.05, 12, 80]} /><meshBasicMaterial color={glow(tk.rose, 1.8)} toneMapped={false} /></mesh>
      {[0, 1, 2].map((i) => (
        <sprite key={i} position={[3.55, -1.55 + i * 1.55, 0]} scale={[2.1, 0.66, 1]}><spriteMaterial map={tagTex[i]} color="#cfcfcf" transparent depthWrite={false} /></sprite>
      ))}
    </>
  );
}

/* 04  the cubes that lock into a grid (the semantic model) */
const NX = 8, NY = 5, NZ = 2, GAP = 0.9;
function Cubes({ tk }) {
  const inst = useRef(); const light = useRef();
  const geo = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 4, 0.14), []);
  const data = useMemo(() => {
    const a = [];
    for (let z = 0; z < NZ; z++) for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const i = a.length;
      a.push({ grid: new THREE.Vector3((x - (NX - 1) / 2) * GAP, (y - (NY - 1) / 2) * GAP, (z - 0.5) * GAP), start: new THREE.Vector3((rnd() - 0.5) * 3.2, (rnd() - 0.5) * 2.4, (rnd() - 0.5) * 3), d: (i / (NX * NY * NZ)) * 0.5 });
    }
    return a;
  }, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const p = story3d.sp, t = clock.elapsedTime; const asm = seg(p, 0.62, 0.77);
    const flash = Math.max(0, 1 - Math.abs(asm - 0.9) * 8) * (asm > 0.75 ? 1 : 0);
    data.forEach((c, i) => {
      const e = sstep(clamp((asm - c.d * 0.8) / 0.55));
      dummy.position.lerpVectors(c.start, c.grid, e); dummy.position.y += Math.sin(t * 0.9 + i) * 0.015;
      const pop = e < 1 ? e : 1 + flash * 0.08;
      dummy.scale.setScalar(Math.max(0.001, 0.58 * pop));
      dummy.rotation.set((1 - e) * 1.2, (1 - e) * 2.4, (1 - e) * 1.6); dummy.updateMatrix(); inst.current.setMatrixAt(i, dummy.matrix);
    });
    inst.current.instanceMatrix.needsUpdate = true; inst.current.material.emissiveIntensity = 0.22 + flash * 0.5; light.current.intensity = flash * 8;
  });
  return (
    <>
      <instancedMesh ref={inst} args={[geo, null, data.length]} frustumCulled={false}>
        <meshStandardMaterial color={tk.indigo} emissive={tk.orchid} emissiveIntensity={0.22} roughness={0.32} metalness={0.25} envMapIntensity={1.1} />
      </instancedMesh>
      <pointLight ref={light} position={[0, 0, 4]} color={tk.onDark} intensity={0} distance={14} />
    </>
  );
}

/* 05  the dashboard panel */
function Panel({ tk }) {
  const panel = useRef(); const lastT = useRef(-1);
  const { c: dc, t: dt } = useMemo(() => canvasTex(1280, 700), []);
  useFrame(() => {
    const k = seg(story3d.sp, 0.82, 0.97);
    if (Math.abs(k - lastT.current) > 0.004 && panel.current.parent.visible) { lastT.current = k; drawDashboard(dc, k, tk); dt.needsUpdate = true; }
  });
  return (
    <>
      <mesh position={[0, 0, -0.04]}><planeGeometry args={[8.9, 4.98]} /><meshBasicMaterial color={tk.orchid} transparent opacity={0.5} /></mesh>
      <mesh ref={panel}><planeGeometry args={[8.7, 4.76]} /><meshBasicMaterial map={dt} color="#cfcfcf" transparent /></mesh>
    </>
  );
}

/** All five compositions. */
export function World({ tk }) {
  return (
    <>
      <Stage i={0}><Tiles tk={tk} /></Stage>
      <Stage i={1} fit={0.9} rotY={-0.6}><Streams tk={tk} /></Stage>
      <Stage i={2} fit={1.15} pos={[-1, 0, 0]}><Hub tk={tk} /></Stage>
      <Stage i={3} fit={1.2}><Cubes tk={tk} /></Stage>
      <Stage i={4} fit={1.05}><Panel tk={tk} /></Stage>
    </>
  );
}
