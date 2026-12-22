// The WebGL scene for the "How it works" story. Loaded on demand (its own chunk) when the section is near the viewport.
// Quality tiers: 2 = full (bloom, tone mapping, 4x multisampling), 1 = bloom and tone mapping without multisampling, 0 = no
// post-processing. Mobile starts at 0. If the frame rate drops, the scene steps itself down a tier.
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { story3d } from "./state";
import { readTokens } from "./tokens";
import { preToneMapped } from "./aces";
import { BackGlow, Particles, World } from "./world";

// The camera is fixed: it looks at the origin from a little above, and each stage's object sits at the origin inside a box of about
// 4.9 x 3.6 (half sizes). fitView() picks the distance and the view offset so that sphere fills the free area beside the text panel (to its right on
// desktop, above it on phones) without touching the edges or the floating buttons. It runs again on every resize and stage change.
const EX = 5.9, EY = 4.5, TILT = 0.07, FAB_ROOM = 76; // half-width and half-height every stage fits inside
function fitView(camera, el, size, mobile) {
  const W = size.width, H = size.height; const host = el.closest(".hc3d"); const panel = host && host.querySelector(".hc3d-panel");
  const cr = el.getBoundingClientRect(); const pr = panel && panel.getBoundingClientRect();
  let x0 = 16, x1 = W - 16, y0 = 16, y1 = H - FAB_ROOM;
  if (pr && pr.width) { if (mobile) y1 = Math.min(y1, pr.top - cr.top - 10); else x0 = Math.max(x0, pr.right - cr.left + 24); }
  const fw = Math.max(80, x1 - x0), fh = Math.max(80, y1 - y0);
  const t = Math.tan((camera.fov * Math.PI) / 360);
  const ppu = 0.94 * Math.min(fw / (2 * EX), fh / (2 * EY)); // pixels per scene unit
  const d = (H / 2) / (t * ppu);
  camera.position.set(0, Math.sin(TILT) * d, Math.cos(TILT) * d); camera.lookAt(0, 0, 0);
  camera.setViewOffset(W, H, W / 2 - (x0 + fw / 2), H / 2 - (y0 + fh / 2), W, H); camera.updateProjectionMatrix();
}

function Rig({ mobile }) {
  const { camera, pointer, size, gl } = useThree();
  const tmp = useMemo(() => ({ q: new THREE.Quaternion(), e: new THREE.Euler(), yaw: 0, pitch: 0, base: new THREE.Quaternion(), stage: -1 }), []);
  const refit = useRef(true);
  useEffect(() => {
    const again = () => { refit.current = true; };
    again(); const t = setTimeout(again, 400); window.addEventListener("resize", again);
    return () => { clearTimeout(t); window.removeEventListener("resize", again); };
  }, [size.width, size.height]);
  useFrame((_, dt) => {
    if (refit.current || tmp.stage !== story3d.stage) { tmp.stage = story3d.stage; refit.current = false; fitView(camera, gl.domElement, size, mobile); tmp.base.copy(camera.quaternion); }
    story3d.sp += (story3d.p - story3d.sp) * (1 - Math.exp(-Math.min(dt, 0.1) * 6));
    tmp.yaw += (-pointer.x * 0.052 - tmp.yaw) * 0.06; tmp.pitch += (pointer.y * 0.035 - tmp.pitch) * 0.06; // max 3 degrees
    camera.quaternion.copy(tmp.base).multiply(tmp.q.setFromEuler(tmp.e.set(tmp.pitch, tmp.yaw, 0)));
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

/** The same navy background in every quality tier: with post-processing the clear colour is pre-compensated for the tone mapper. */
function Clear({ tk, post }) {
  const gl = useThree((s) => s.gl);
  const comp = useMemo(() => preToneMapped(tk.navy), [tk]);
  useEffect(() => { gl.setClearColor(post ? comp : new THREE.Color(tk.navy)); }, [gl, post, comp, tk]);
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
  const maxDpr = mobile ? 1.25 : 1.5;
  return (
    <Canvas dpr={[1, maxDpr]} frameloop={active ? "always" : "never"} camera={{ fov: 45, near: 0.1, far: 80, position: [0, 1.5, 14] }}
      gl={{ antialias: tier === 0, powerPreference: "high-performance", alpha: false, stencil: false, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1 }} onCreated={({ gl }) => gl.setClearColor(tk.navy)}>
      <Env />
      <Clear tk={tk} post={tier >= 1} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 7, 6]} intensity={1.0} color={tk.onDark} />
      <directionalLight position={[-6, -2, 4]} intensity={0.35} color={tk.orchid} />
      <Rig mobile={mobile} />
      <BackGlow tk={tk} />
      <World tk={tk} />
      <Particles tk={tk} count={mobile ? 340 : 1300} />
      <Monitor onTier={() => setTier((t) => Math.max(0, t - 1))} onReady={onReady} />
      {tier >= 1 && (
        <EffectComposer multisampling={tier >= 2 ? 4 : 0} disableNormalPass>
          <Bloom intensity={0.6} luminanceThreshold={0.85} luminanceSmoothing={0.12} radius={0.5} mipmapBlur />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
