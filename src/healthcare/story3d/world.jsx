// The scene objects. Everything reads story3d.sp (smoothed scroll progress 0..1) every frame, so scrolling back reverses it.
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { drawDashboard, drawTag, drawTileArt } from "./canvasArt";
import { particleFrag, particleVert } from "./shaders";
import { story3d } from "./state";

const clamp = (x) => Math.min(1, Math.max(0, x));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const sstep = (x) => x * x * (3 - 2 * x);
const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; })();

export const TILES = [
  { kind: "patients", label: "Patients", pos: [-7, 2, -3] }, { kind: "providers", label: "Providers", pos: [-3, -2.4, -1] },
  { kind: "drugs", label: "Drugs", pos: [2, 2.8, -4] }, { kind: "vaccines", label: "Vaccines", pos: [6.5, -1, -2] },
  { kind: "scripts", label: "Scripts", pos: [-5, 0.2, -8] }, { kind: "payroll", label: "Payroll", pos: [0, -0.8, -7] },
  { kind: "finance", label: "Finance", pos: [4.8, 3, -9.5] }, { kind: "hr", label: "HR", pos: [-1.5, 3.2, -11] },
];

function roundedRect(w, h, r) {
  const s = new THREE.Shape(); const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
}
const canvasTex = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, t }; };

/* glass: real refraction (transmission) on the full tier, a cheap translucent look otherwise */
function GlassMaterial({ tk, full, tint = tk.plum2, opacity = 0.32 }) {
  return full
    ? <meshPhysicalMaterial color={tint} transmission={1} thickness={0.9} roughness={0.08} ior={1.3} attenuationColor={tk.orchid} attenuationDistance={4} clearcoat={1} envMapIntensity={1.2} />
    : <meshPhysicalMaterial color={tint} transparent opacity={opacity} roughness={0.15} clearcoat={1} envMapIntensity={1} depthWrite={false} />;
}

/* 01  eight floating glass tiles, each with a line icon */
export function Tiles({ tk, full }) {
  const refs = useRef([]);
  const geo = useMemo(() => new THREE.ExtrudeGeometry(roundedRect(3, 2, 0.22), { depth: 0.14, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 6 }).translate(0, 0, -0.07), []);
  const tex = useMemo(() => TILES.map((t) => { const { c, t: tx } = canvasTex(512, 340); drawTileArt(c, t.kind, t.label, tk); tx.needsUpdate = true; return tx; }), [tk]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, p = story3d.sp; const fade = 1 - sstep(seg(p, 0.14, 0.3));
    refs.current.forEach((g, i) => {
      if (!g) return; const b = TILES[i].pos;
      g.position.set(b[0], b[1] + Math.sin(t * 0.5 + i) * 0.18, b[2] + Math.sin(t * 0.3 + i * 2) * 0.12);
      g.rotation.set(Math.sin(t * 0.22 + i) * 0.08, Math.cos(t * 0.2 + i) * 0.12 + (b[0] > 0 ? -0.18 : 0.18), 0);
      g.scale.setScalar(0.001 + fade); g.visible = fade > 0.01;
    });
  });
  return TILES.map((t, i) => (
    <group key={t.kind} ref={(el) => (refs.current[i] = el)}>
      <mesh geometry={geo}><GlassMaterial tk={tk} full={full} /></mesh>
      <mesh position={[0, 0, 0.12]}><planeGeometry args={[2.7, 1.8]} /><meshBasicMaterial map={tex[i]} transparent depthWrite={false} toneMapped={false} /></mesh>
    </group>
  ));
}

/* 01-03  the particles */
export function Particles({ tk, count }) {
  const mat = useRef();
  const { geometry, uniforms } = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const seed = new Float32Array(count * 4), misc = new Float32Array(count * 3), u = new Float32Array(count), pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 4; k++) seed[i * 4 + k] = rnd();
      misc[i * 3] = Math.floor(rnd() * 8); misc[i * 3 + 1] = Math.floor(rnd() * 3); misc[i * 3 + 2] = rnd() < 0.035 ? 1 : 0; u[i] = rnd();
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4));
    g.setAttribute("aMisc", new THREE.BufferAttribute(misc, 3)); g.setAttribute("aU", new THREE.BufferAttribute(u, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, -20), 60);
    return { geometry: g, uniforms: {
      uTime: { value: 0 }, uMixS: { value: 0 }, uMixH: { value: 0 }, uAlpha: { value: 1 }, uSize: { value: 8 }, uPx: { value: Math.min(window.devicePixelRatio, 1.5) },
      uTiles: { value: TILES.map((t) => new THREE.Vector3(...t.pos)) },
      uColA: { value: new THREE.Color(tk.onDark) }, uColB: { value: new THREE.Color(tk.orchid).lerp(new THREE.Color(tk.onDark), 0.45) }, uColC: { value: new THREE.Color(tk.rose) },
    } };
  }, [count, tk]);
  useFrame(({ clock }) => {
    const p = story3d.sp, u = mat.current.uniforms;
    u.uTime.value = clock.elapsedTime; u.uMixS.value = seg(p, 0.17, 0.3); u.uMixH.value = seg(p, 0.38, 0.5);
    u.uAlpha.value = 1 - 0.78 * sstep(seg(p, 0.56, 0.74));
  });
  return <points geometry={geometry} frustumCulled={false}><shaderMaterial ref={mat} vertexShader={particleVert} fragmentShader={particleFrag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points>;
}

/* 02  the three streams (faint tubes) and the gate */
export function Streams({ tk }) {
  const grp = useRef(); const ring = useRef(); const ring2 = useRef();
  const tubes = useMemo(() => [0, 1, 2].map((k) => {
    const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; const ang = k * 2.0944 + u * 10; const r = THREE.MathUtils.lerp(3.4, 0.6, Math.min(1, u * 2)); pts.push(new THREE.Vector3(Math.cos(ang) * r, Math.sin(ang) * r * 0.75, THREE.MathUtils.lerp(-13, -31, u))); }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.018, 6, false);
  }), []);
  useFrame(({ clock }) => {
    const p = story3d.sp, a = sstep(seg(p, 0.16, 0.3)) * (1 - sstep(seg(p, 0.5, 0.62)));
    grp.current.children.forEach((m) => { if (m.material) m.material.opacity = 0.5 * a; }); grp.current.visible = a > 0.01;
    const k = 1 + Math.sin(clock.elapsedTime * 2) * 0.015; ring.current.scale.setScalar(k); ring2.current.rotation.z = clock.elapsedTime * 0.3;
  });
  return (
    <group ref={grp}>
      {tubes.map((g, i) => <mesh key={i} geometry={g}><meshBasicMaterial color={tk.onDark} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>)}
      <mesh ref={ring} position={[0, 0, -22.5]}><torusGeometry args={[2.1, 0.06, 16, 96]} /><meshBasicMaterial color={tk.onDark} transparent opacity={0.9} toneMapped={false} /></mesh>
      <mesh ref={ring2} position={[0, 0, -22.5]}><torusGeometry args={[2.6, 0.02, 8, 96]} /><meshBasicMaterial color={tk.rose} transparent opacity={0.7} toneMapped={false} /></mesh>
    </group>
  );
}

/* 03  the hub: a glass cylinder with Bronze / Silver / Gold layers filling with light */
export function Hub({ tk, full }) {
  const layers = useRef([]); const tags = useRef([]); const body = useRef(); const base = useRef();
  const cols = [tk.orchid, tk.onDark, tk.rose];
  const tagTex = useMemo(() => ["Bronze", "Silver", "Gold"].map((l, i) => { const { c, t } = canvasTex(256, 80); drawTag(c, l, cols[i], tk); t.needsUpdate = true; return t; }), [tk]); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(({ clock }) => {
    const p = story3d.sp, t = clock.elapsedTime; const vis = sstep(seg(p, 0.3, 0.4)) * (1 - 0.55 * sstep(seg(p, 0.66, 0.8)));
    body.current.visible = vis > 0.01; body.current.scale.setScalar(0.4 + 0.6 * vis + Math.sin(t * 0.9) * 0.008);
    layers.current.forEach((m, i) => { const f = sstep(seg(p, 0.42 + i * 0.06, 0.48 + i * 0.06)); m.scale.y = 0.02 + f * 0.98; m.material.emissiveIntensity = 0.25 + f * 0.7 + Math.sin(t * 1.4 + i) * 0.12; });
    tags.current.forEach((s, i) => { const o = sstep(seg(p, 0.44 + i * 0.06, 0.5 + i * 0.06)) * (1 - sstep(seg(p, 0.62, 0.72))); s.material.opacity = o; s.visible = o > 0.01; });
    base.current.rotation.z = t * 0.25;
  });
  return (
    <group position={[0, 0, -36]}>
      <group ref={body}>
        <mesh><cylinderGeometry args={[2.2, 2.2, 5, 64, 1, true]} /><GlassMaterial tk={tk} full={full} tint={tk.plum2} opacity={0.22} /></mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} ref={(el) => (layers.current[i] = el)} position={[0, -1.55 + i * 1.55, 0]}>
            <cylinderGeometry args={[1.7, 1.7, 1.3, 48]} /><meshStandardMaterial color={tk.navy2} emissive={cols[i]} emissiveIntensity={0.5} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[0, 2.5, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.2, 0.05, 12, 80]} /><meshBasicMaterial color={tk.onDark} toneMapped={false} /></mesh>
        <mesh ref={base} position={[0, -2.55, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.7, 0.05, 12, 80]} /><meshBasicMaterial color={tk.rose} toneMapped={false} /></mesh>
      </group>
      {[0, 1, 2].map((i) => (
        <sprite key={i} ref={(el) => (tags.current[i] = el)} position={[3.9, -1.55 + i * 1.55, 0]} scale={[1.9, 0.6, 1]}><spriteMaterial map={tagTex[i]} transparent opacity={0} depthWrite={false} toneMapped={false} /></sprite>
      ))}
    </group>
  );
}

/* 04-05  the cubes that lock into a grid, then unfold into the dashboard panel */
const NX = 8, NY = 5, NZ = 2;
export function Model({ tk, full }) {
  const inst = useRef(); const panel = useRef(); const light = useRef(); const frame = useRef();
  const data = useMemo(() => {
    const a = []; const dash = [];
    for (let z = 0; z < NZ; z++) for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const i = a.length;
      a.push({ grid: new THREE.Vector3((x - (NX - 1) / 2) * 0.56, 5 + (y - (NY - 1) / 2) * 0.56, -36 + (z - 0.5) * 0.56), start: new THREE.Vector3((rnd() - 0.5) * 1.8, 2.8 + rnd() * 0.8, -36 + (rnd() - 0.5) * 1.8), d: (i / (NX * NY * NZ)) * 0.5 });
      dash.push(new THREE.Vector3((x / (NX - 1) - 0.5) * 9, 4.5 + (y / (NY - 1) - 0.5) * 4.6, -44));
    }
    return { a, dash };
  }, []);
  const { c: dc, t: dt } = useMemo(() => canvasTex(1280, 700), []);
  const lastT = useRef(-1); const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const p = story3d.sp, t = clock.elapsedTime;
    const asm = seg(p, 0.6, 0.78), unf = sstep(seg(p, 0.8, 0.9)), flash = Math.max(0, 1 - Math.abs(seg(p, 0.7, 0.8) - 0.55) * 4) * (asm >= 0.7 ? 1 : 0);
    inst.current.visible = asm > 0.001 && unf < 0.999;
    data.a.forEach((c, i) => {
      const e = sstep(clamp((asm - c.d * 0.8) / 0.55)); const lock = Math.min(1, e);
      dummy.position.lerpVectors(c.start, c.grid, lock); dummy.position.lerp(data.dash[i], unf);
      dummy.position.y += Math.sin(t * 0.9 + i) * 0.02 * (1 - unf);
      const pop = e < 1 ? e : 1 + Math.max(0, 0.25 - (asm - 0.7) * 2) * (asm > 0.7 ? 1 : 0);
      dummy.scale.set(0.34, 0.34, 0.34).multiplyScalar(Math.max(0.001, pop * (1 - unf)));
      dummy.rotation.set(0, (1 - lock) * 2.4, (1 - lock) * 1.6); dummy.updateMatrix(); inst.current.setMatrixAt(i, dummy.matrix);
    });
    inst.current.instanceMatrix.needsUpdate = true; inst.current.material.emissiveIntensity = 0.9 + flash * 4;
    light.current.intensity = flash * 40;
    const k = seg(p, 0.86, 0.98); panel.current.visible = unf > 0.01; panel.current.scale.set(0.3 + unf * 0.7, 0.04 + unf * 0.96, 1);
    panel.current.material.opacity = unf; frame.current.scale.copy(panel.current.scale); frame.current.visible = panel.current.visible; frame.current.material.opacity = 0.55 * unf;
    if (unf > 0.01 && Math.abs(k - lastT.current) > 0.004) { lastT.current = k; drawDashboard(dc, k, tk); dt.needsUpdate = true; }
  });
  return (
    <>
      <instancedMesh ref={inst} args={[null, null, data.a.length]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color={tk.navy2} emissive={tk.onDark} emissiveIntensity={0.9} roughness={0.25} metalness={0.2} />
      </instancedMesh>
      <pointLight ref={light} position={[0, 5, -35]} color={tk.onDark} intensity={0} distance={14} />
      <mesh ref={frame} position={[0, 4.5, -44.05]} visible={false}><planeGeometry args={[10.1, 5.6]} /><meshBasicMaterial color={tk.orchid} transparent opacity={0} toneMapped={false} /></mesh>
      <mesh ref={panel} position={[0, 4.5, -44]} visible={false}><planeGeometry args={[9.8, 5.35]} /><meshBasicMaterial map={dt} transparent opacity={0} toneMapped={false} /></mesh>
    </>
  );
}
