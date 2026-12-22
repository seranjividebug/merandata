// 2D-canvas drawings used as textures: the icon + label on each source tile, the Bronze/Silver/Gold tags and the
// dashboard panel. Drawing in a canvas keeps the 3D chunk free of font and SVG loaders.
const TAU = Math.PI * 2;

const ICONS = {
  patients: (c, s) => { c.beginPath(); c.arc(0, -s * 0.42, s * 0.3, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, s * 0.62, s * 0.62, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); },
  providers: (c, s) => { c.beginPath(); c.arc(0, 0, s * 0.62, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(0, -s * 0.3); c.lineTo(0, s * 0.3); c.moveTo(-s * 0.3, 0); c.lineTo(s * 0.3, 0); c.stroke(); },
  drugs: (c, s) => { c.rotate(-0.7); c.beginPath(); c.roundRect(-s * 0.7, -s * 0.32, s * 1.4, s * 0.64, s * 0.32); c.stroke(); c.beginPath(); c.moveTo(0, -s * 0.32); c.lineTo(0, s * 0.32); c.stroke(); },
  vaccines: (c, s) => { c.rotate(-0.78); c.beginPath(); c.roundRect(-s * 0.5, -s * 0.2, s * 0.9, s * 0.4, s * 0.08); c.stroke(); c.beginPath(); c.moveTo(s * 0.4, 0); c.lineTo(s * 0.8, 0); c.moveTo(-s * 0.5, 0); c.lineTo(-s * 0.7, 0); c.moveTo(-s * 0.7, -s * 0.28); c.lineTo(-s * 0.7, s * 0.28); c.stroke(); },
  scripts: (c, s) => { c.beginPath(); c.roundRect(-s * 0.46, -s * 0.62, s * 0.92, s * 1.24, s * 0.1); c.stroke(); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-s * 0.24, -s * 0.28 + i * s * 0.3); c.lineTo(s * 0.24, -s * 0.28 + i * s * 0.3); c.stroke(); } },
  payroll: (c, s) => { c.beginPath(); c.roundRect(-s * 0.7, -s * 0.4, s * 1.4, s * 0.8, s * 0.12); c.stroke(); c.beginPath(); c.arc(0, 0, s * 0.2, 0, TAU); c.stroke(); },
  finance: (c, s) => { [[-0.5, 0.3], [-0.12, 0.6], [0.26, 0.95]].forEach(([x, h]) => { c.beginPath(); c.roundRect(x * s, s * 0.5 - h * s, s * 0.26, h * s, s * 0.05); c.stroke(); }); c.beginPath(); c.moveTo(-s * 0.7, s * 0.56); c.lineTo(s * 0.7, s * 0.56); c.stroke(); },
  hr: (c, s) => { [[-0.28, 1], [0.34, 0.8]].forEach(([x, k]) => { c.beginPath(); c.arc(x * s, -s * 0.3 * k, s * 0.24 * k, 0, TAU); c.stroke(); c.beginPath(); c.arc(x * s, s * 0.55 * k, s * 0.5 * k, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }); },
};

/** One source tile: line icon above a small label, on a transparent canvas (the glass is a separate mesh). */
export function drawTileArt(canvas, kind, label, tk) {
  const c = canvas.getContext("2d"); const W = canvas.width, H = canvas.height;
  c.clearRect(0, 0, W, H);
  c.save(); c.translate(W / 2, H * 0.4); c.strokeStyle = tk.onDark; c.lineWidth = W * 0.026; c.lineCap = "round"; c.lineJoin = "round";
  ICONS[kind](c, W * 0.13); c.restore();
  c.fillStyle = tk.onDark; c.globalAlpha = 0.85; c.font = `600 ${Math.round(H * 0.12)}px ${tk.font}`; c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(label, W / 2, H * 0.82); c.globalAlpha = 1;
}

/** A small floating tag ("Bronze", "Silver", "Gold"): a rounded pill with a coloured dot. */
export function drawTag(canvas, label, color, tk) {
  const c = canvas.getContext("2d"); const W = canvas.width, H = canvas.height;
  c.clearRect(0, 0, W, H);
  c.fillStyle = "rgba(12,18,48,.6)"; c.strokeStyle = color; c.lineWidth = 3; c.beginPath(); c.roundRect(3, 3, W - 6, H - 6, H / 2); c.fill(); c.stroke();
  c.fillStyle = color; c.beginPath(); c.arc(H * 0.5, H / 2, H * 0.14, 0, TAU); c.fill();
  c.fillStyle = "#fff"; c.font = `700 ${Math.round(H * 0.38)}px ${tk.font}`; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(label, H * 0.8, H / 2 + 2);
}

const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const KPIS = [["Patients", 24.6, "K", 1], ["Margin", 7.4, "%", 1], ["Denials", 9.1, "%", 1]];
const BARS = [40, 58, 50, 72, 64, 84, 78, 96];
const TREND = [30, 44, 38, 52, 47, 62, 58, 74];

/** The finale panel. t runs 0..1: KPIs count up, bars rise, the line draws in. All figures are sample values. */
export function drawDashboard(canvas, t, tk) {
  const c = canvas.getContext("2d"); const W = canvas.width, H = canvas.height;
  c.clearRect(0, 0, W, H);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, tk.navy2); g.addColorStop(1, tk.navy);
  c.fillStyle = g; c.beginPath(); c.roundRect(0, 0, W, H, 34); c.fill();
  c.fillStyle = "#fff"; c.font = `700 ${H * 0.058}px ${tk.font}`; c.textAlign = "left"; c.textBaseline = "alphabetic";
  c.fillText("Executive view · sample data", W * 0.05, H * 0.1);
  KPIS.forEach(([l, v, u, d], i) => {
    const x = W * 0.05 + i * W * 0.3, y = H * 0.16, w = W * 0.28, h = H * 0.22;
    c.fillStyle = "rgba(255,255,255,.07)"; c.strokeStyle = "rgba(255,255,255,.14)"; c.lineWidth = 2; c.beginPath(); c.roundRect(x, y, w, h, 20); c.fill(); c.stroke();
    c.fillStyle = tk.onDark; c.font = `600 ${H * 0.046}px ${tk.font}`; c.fillText(l, x + w * 0.08, y + h * 0.36);
    c.fillStyle = "#fff"; c.font = `800 ${H * 0.098}px ${tk.font}`; c.fillText((v * ease(t * 1.4 - i * 0.1)).toFixed(d) + u, x + w * 0.08, y + h * 0.82);
  });
  const px = W * 0.05, py = H * 0.43, pw = W * 0.6, ph = H * 0.5;
  c.fillStyle = "rgba(255,255,255,.06)"; c.strokeStyle = "rgba(255,255,255,.14)"; c.beginPath(); c.roundRect(px, py, pw, ph, 22); c.fill(); c.stroke();
  const bw = pw * 0.07, gap = (pw * 0.9 - bw * 8) / 7;
  BARS.forEach((v, i) => {
    const h = (ph * 0.76) * (v / 96) * ease(t * 1.5 - i * 0.07); const x = px + pw * 0.05 + i * (bw + gap), y = py + ph * 0.9 - h;
    const bg = c.createLinearGradient(0, y, 0, y + h); bg.addColorStop(0, tk.onDark); bg.addColorStop(1, tk.orchid);
    c.fillStyle = bg; c.beginPath(); c.roundRect(x, y, bw, Math.max(h, 1), 8); c.fill();
  });
  const n = TREND.length; const prog = ease(t * 1.3 - 0.15) * (n - 1);
  c.strokeStyle = "#fff"; c.lineWidth = 5; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath();
  for (let i = 0; i <= Math.floor(prog); i++) {
    const x = px + pw * 0.05 + i * (bw + gap) + bw / 2, y = py + ph * 0.9 - (ph * 0.76) * (TREND[i] / 96);
    if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.stroke();
  const dx = px + pw + W * 0.03, dw = W - dx - W * 0.05; const cx = dx + dw / 2, cy = py + ph / 2, r = Math.min(dw, ph) * 0.34;
  c.fillStyle = "rgba(255,255,255,.06)"; c.strokeStyle = "rgba(255,255,255,.14)"; c.beginPath(); c.roundRect(dx, py, dw, ph, 22); c.fill(); c.stroke();
  [[0.48, tk.onDark], [0.3, tk.orchid], [0.22, "rgba(255,255,255,.3)"]].reduce((a0, [share, col]) => {
    const a1 = a0 + share * TAU * ease(t * 1.4 - 0.2); c.strokeStyle = col; c.lineWidth = r * 0.42; c.beginPath(); c.arc(cx, cy, r, a0, Math.max(a0, a1 - 0.03)); c.stroke(); return a0 + share * TAU * ease(t * 1.4 - 0.2);
  }, -Math.PI / 2);
}
