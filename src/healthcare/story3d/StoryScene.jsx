// The WebGL scene for the "How it works" story. Loaded on demand (its own chunk) when the section is near the viewport.
// Quality tiers: 2 = full (glass refraction, bloom, depth of field), 1 = no depth of field, 0 = cheap glass and no
// post-processing. Mobile starts at 0. If the frame rate drops, the scene steps itself down a tier.
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, DepthOfField, EffectComposer, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { story3d } from "./state";
import { readTokens } from "./tokens";
import { Hub, Model, Particles, Streams, Tiles } from "./world";

// camera keyframes: [progress, position, look-at target]
const KEYS = [
  [0, [0, 0.5, 7], [0, 0, -8]], [0.1, [1, 0.8, -3], [0, 0, -14]], [0.19, [0, 0.3, -12], [0, 0, -22]], [0.3, [0, 0.2, -20], [0, 0, -30]],
  [0.4, [6, 1.5, -27], [0, 0, -36]], [0.5, [9, 2.2, -36], [0, 0, -36]], [0.6, [6, 3, -45], [0, 1.5, -36]], [0.7, [0, 4.2, -27], [0, 4.5, -36]],
  [0.8, [0, 4.6, -28], [0, 4.5, -40]], [1, [0, 4.6, -31], [0, 4.5, -44]],
];
const toU = (p) => {
  let i = 0; while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
  const l = Math.min(1, Math.max(0, (p - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0])));
  return (i + l * l * (3 - 2 * l) * 0.35 + l * 0.65) / (KEYS.length - 1);
};

function Rig({ focus }) {
  const { camera, pointer, size } = useThree();
  const posC = useMemo(() => new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k[1]))), []);
  const tgtC = useMemo(() => new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k[2]))), []);
  const tmp = useMemo(() => ({ q: new THREE.Quaternion(), e: new THREE.Euler(), yaw: 0, pitch: 0 }), []);
  useFrame((_, dt) => {
    // desktop: shift the scene right so the subject sits beside the glass panel
    const off = size.width >= 1024 ? -size.width * 0.15 : 0;
    if (camera.view?.offsetX !== off || camera.view?.fullWidth !== size.width) camera.setViewOffset(size.width, size.height, off, 0, size.width, size.height);
    story3d.sp += (story3d.p - story3d.sp) * (1 - Math.exp(-Math.min(dt, 0.1) * 6));
    const u = toU(story3d.sp);
    posC.getPoint(u, camera.position); tgtC.getPoint(u, focus); camera.lookAt(focus);
    tmp.yaw += (-pointer.x * 0.052 - tmp.yaw) * 0.06; tmp.pitch += (pointer.y * 0.035 - tmp.pitch) * 0.06; // max 3 degrees
    camera.quaternion.multiply(tmp.q.setFromEuler(tmp.e.set(tmp.pitch, tmp.yaw, 0)));
  });
  return null;
}

function Env() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl); const rt = pm.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = rt.texture; scene.environmentIntensity = 0.55;
    return () => { scene.environment = null; rt.dispose(); pm.dispose(); };
  }, [gl, scene]);
  return null;
}

function Monitor({ onTier, onReady }) {
  const acc = useRef({ n: 0, t: 0, frames: 0 });
  useFrame((_, dt) => {
    const a = acc.current; a.frames++;
    if (a.frames === 4) onReady();
    if (a.frames < 90) return; // warm-up: shader compile and texture upload
    a.n++; a.t += dt;
    if (a.n === 60) { const avg = a.t / a.n; window.__hcStoryFps = Math.round(1 / avg); if (avg > 0.026) onTier(); a.n = 0; a.t = 0; }
  });
  return null;
}

export default function StoryScene({ mobile, active, onReady }) {
  const tk = useMemo(() => readTokens(), []);
  const [tier, setTier] = useState(mobile ? 0 : 2);
  const focus = useMemo(() => new THREE.Vector3(), []);
  const full = tier >= 2;
  const maxDpr = mobile ? 1.25 : 1.5;
  return (
    <Canvas dpr={[1, maxDpr]} frameloop={active ? "always" : "never"} camera={{ fov: 60, near: 0.1, far: 140, position: [0, 0.5, 7] }}
      gl={{ antialias: tier === 0, powerPreference: "high-performance", alpha: false, stencil: false }} onCreated={({ gl }) => gl.setClearColor(tk.navy)}>
      <fog attach="fog" args={[tk.navy, 14, 80]} />
      <Env />
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 8, 4]} intensity={1.1} color={tk.onDark} />
      <pointLight position={[0, 1, -36]} intensity={30} color={tk.orchid} distance={22} />
      <Rig focus={focus} />
      <Tiles tk={tk} full={full} />
      <Particles tk={tk} count={mobile ? 650 : 2600} />
      <Streams tk={tk} />
      <Hub tk={tk} full={full} />
      <Model tk={tk} full={full} />
      <Monitor onTier={() => setTier((t) => Math.max(0, t - 1))} onReady={onReady} />
      {tier >= 1 && (
        <EffectComposer multisampling={0} disableNormalPass>
          <Bloom intensity={0.5} luminanceThreshold={0.75} luminanceSmoothing={0.25} mipmapBlur />
          {tier >= 2 ? <DepthOfField target={focus} focalLength={0.05} bokehScale={0.9} height={360} /> : <></>}
          <Vignette offset={0.28} darkness={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
