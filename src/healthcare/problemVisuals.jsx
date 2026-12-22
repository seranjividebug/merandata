import { T } from "./kit";

// The four small coded visuals of "The problem" cards, and the node they pull together into at the end.
// Pure SVG + CSS, no text, all aria-hidden. Each shows its final state by default; under .is-motion the CSS
// plays it once when its card gets .is-play. Only transform and opacity are animated (see healthcare.css, ".pv").

const Pv = ({ kind, vb = "0 0 320 140", children }) => (
  <svg className={"pv pv-" + kind} viewBox={vb} aria-hidden="true" focusable="false" role="presentation">{children}</svg>
);

/* 01 three systems drifting apart, links broken */
export function VisualSystems() {
  const blocks = [
    { x: 138, y: 76, dx: -100, dy: 4, label: "EHR", icon: <>
      <rect className="a" x="-8.5" y="-15" width="7" height="20" rx="2" /><rect className="a" x="-15" y="-8.5" width="20" height="7" rx="2" />
      <rect className="am ol" x="0" y="-2" width="15" height="19" rx="3" /><rect className="a" x="4" y="-4" width="7" height="4" rx="1.5" />
      <rect className="a" x="3" y="4" width="9" height="2" rx="1" /><rect className="a" x="3" y="8.5" width="9" height="2" rx="1" /><rect className="a" x="3" y="13" width="6" height="2" rx="1" /></> },
    { x: 160, y: 56, dx: 0, dy: -10, label: "Pharmacy", icon: <g transform="rotate(-40)">
      <rect className="am ol" x="-15" y="-7.5" width="30" height="15" rx="7.5" /><path className="a" d="M-7.5 -7.5 a7.5 7.5 0 0 0 0 15 h7.5 v-15 z" /><path className="hl" d="M-10 -3 a4 4 0 0 1 3 -2" /></g> },
    { x: 182, y: 76, dx: 100, dy: 4, label: "Finance", icon: <>
      <rect className="a" x="-16" y="2" width="5" height="9" rx="1.5" /><rect className="a" x="-9" y="-4" width="5" height="15" rx="1.5" /><rect className="a" x="-2" y="-12" width="5" height="23" rx="1.5" />
      <rect className="am" x="-18" y="11" width="24" height="2" rx="1" /><circle className="am ol" cx="10" cy="8" r="8.5" /><T x="10" y="11.4" className="coin">$</T></> },
  ];
  return (
    <Pv kind="systems" vb="0 0 400 140"><g transform="translate(40 0)">
      <defs>
        <linearGradient id="pvg-sys" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--orchid)" }} /><stop offset="1" style={{ stopColor: "var(--on-dark)" }} /></linearGradient>
        <linearGradient id="pvf-sys" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.16 }} /><stop offset="1" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.05 }} /></linearGradient>
      </defs>
      <g className="links">
        <path className="dash" d="M68 62 Q98 46 134 46" /><path className="dash" d="M186 46 Q222 46 252 62" /><path className="dash" d="M62 100 Q160 134 258 100" />
        <g className="cut"><path d="M96 46 l8 8 m0 -8 l-8 8" /><path d="M216 46 l8 8 m0 -8 l-8 8" /><path d="M156 110 l8 8 m0 -8 l-8 8" /></g>
      </g>
      {blocks.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y})`}>
          <g className="blk" style={{ "--dx": b.dx + "px", "--dy": b.dy + "px" }}>
            <rect className="tile" x="-28" y="-28" width="56" height="56" rx="14" />
            <g transform="scale(1.12)">{b.icon}</g>
            <T x="0" y="46" className="lbl">{b.label}</T>
          </g>
        </g>
      ))}
    </g></Pv>
  );
}

/* 02 manual work (a grid filled in by hand) flowing to a few experts */
export function VisualManual() {
  const cells = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) cells.push({ r, c, on: (r + c * 2) % 3 !== 0 });
  let k = -1;
  return (
    <Pv kind="manual" vb="0 0 400 140">
      <defs>
        <linearGradient id="pvg-man" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--orchid)" }} /><stop offset="1" style={{ stopColor: "var(--on-dark)" }} /></linearGradient>
        <linearGradient id="pvf-man" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.16 }} /><stop offset="1" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.05 }} /></linearGradient>
        <linearGradient id="pvc-man" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--orchid)" }} /><stop offset="1" style={{ stopColor: "var(--on-dark)" }} /></linearGradient>
        <linearGradient id="pvl-man" gradientUnits="userSpaceOnUse" x1="206" y1="0" x2="290" y2="0"><stop offset="0" style={{ stopColor: "var(--rose)" }} /><stop offset="1" style={{ stopColor: "var(--orchid)" }} /></linearGradient>
      </defs>
      <rect className="tile" x="8" y="6" width="186" height="100" rx="12" />
      {cells.map(({ r, c, on }) => {
        const i = on ? ++k : 0;
        return <rect key={r + "-" + c} className={on ? "cell on" : "cell"} style={on ? { "--i": i } : undefined} x={15 + c * 25} y={14 + r * 23} width="20" height="18" rx="4" />;
      })}
      <g className="ptr"><rect className="ptr-f" x="-3" y="-14" width="6" height="19" rx="3" /><rect className="ptr-f" x="-9" y="0" width="18" height="13" rx="5" /></g>
      <T x="101" y="126" className="lbl">Manual Work</T>
      <g className="flow">
        <path className="fl" d="M206 34 C238 34 240 52 266 52" /><path className="fl" d="M206 82 C238 82 240 64 266 64" />
        <path className="fl2" d="M236 58 H274" /><path className="fh" d="M270 48 L288 58 L270 68 z" />
      </g>
      <g className="person">
        <circle className="tile" cx="335" cy="34" r="15" />
        <path className="tile" d="M303 92 q0 -26 32 -26 q32 0 32 26 q0 6 -6 6 h-52 q-6 0 -6 -6z" />
        <circle className="clk" cx="362" cy="86" r="15" /><path className="as" d="M362 76 V86" />
        <path className="as hand" d="M362 86 L369 86" style={{ transformOrigin: "362px 86px" }} />
      </g>
      <T x="335" y="126" className="lbl">Few Experts</T>
    </Pv>
  );
}

/* 03 three locations, three mismatched charts */
export function VisualLocations() {
  const pin = <g transform="scale(.8)"><path className="a" d="M0 0 C-12 -14 -14 -20 -14 -26 a14 14 0 0 1 28 0 c0 6 -2 12 -14 26z" /><circle className="hole" cx="0" cy="-26" r="5" /></g>;
  const cols = [
    { x: 70, y: 46, rot: -3, label: "Location 1", chart: [18, 32, 24, 40, 28].map((h, j) => <rect key={j} className="a bar" style={{ "--j": j }} x={-30 + j * 14} y={54 - h} width="9" height={h} rx="2" />) },
    { x: 200, y: 56, rot: 2, label: "Location 2", chart: <path className="as ln" d="M-30 46 L-14 30 L0 38 L16 16 L30 24" /> },
    { x: 330, y: 49, rot: -1.5, label: "Location 3", chart: <><circle className="am ol" cx="0" cy="32" r="20" /><path className="a" d="M0 32 L0 12 A20 20 0 0 1 17 42 Z" /></> },
  ];
  return (
    <Pv kind="loc" vb="0 0 400 140">
      <defs>
        <linearGradient id="pvg-loc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--orchid)" }} /><stop offset="1" style={{ stopColor: "var(--on-dark)" }} /></linearGradient>
        <linearGradient id="pvf-loc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.16 }} /><stop offset="1" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.05 }} /></linearGradient>
      </defs>
      <g className="links">
        <path className="dash" d="M114 84 Q136 94 158 92" /><path className="dash" d="M242 92 Q266 92 288 80" />
        <g className="cut"><path d="M131 84 l8 8 m0 -8 l-8 8" /><path d="M259 84 l8 8 m0 -8 l-8 8" /></g>
      </g>
      {cols.map((c, i) => (
        <g key={i} transform={`translate(${c.x} 0)`}>
          <g className="drop" style={{ "--i": i }}><g transform={`translate(0 ${c.y - 6})`}>{pin}</g></g>
          <g className="chart" style={{ "--i": i }} transform={`translate(0 ${c.y}) rotate(${c.rot})`}>
            <rect className="tile" x="-42" y="0" width="84" height="60" rx="12" />
            {c.chart}
          </g>
          <T x="0" y="132" className="lbl">{c.label}</T>
        </g>
      ))}
    </Pv>
  );
}

/* 04 a multi-day prep calendar flowing into the regulatory reports */
export function VisualDeadline() {
  const X0 = 30, Y0 = 42, W = 17, H = 13, GX = 22, GY = 18;
  // order the days light up in: row 1 right half, row 2 right to left, row 3 left to right, then the due day
  const order = [[0, 4], [0, 5], [0, 6], [1, 4], [1, 3], [1, 2], [1, 1], [1, 0], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4]];
  const due = [2, 5];
  const pos = ([r, c]) => [X0 + c * GX, Y0 + r * GY];
  const key = (r, c) => r + "-" + c;
  const idx = new Map(order.map((rc, i) => [key(...rc), i]));
  const cells = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) cells.push([r, c]);
  const sheet = (ox, oy, label, i) => {
    const P = [262 + ox, 40 + oy], u = [48, -18], v = [42, 18];
    const pt = (a, b) => [P[0] + a * u[0] + b * v[0], P[1] + a * u[1] + b * v[1]];
    const poly = (dy) => [pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)].map(([x, y]) => `${x.toFixed(1)},${(y + dy).toFixed(1)}`).join(" ");
    const lines = [0.3, 0.5, 0.7].map((b) => [pt(0.12, b), pt(b === 0.5 ? 0.8 : 0.62, b)]);
    const [tx, ty] = pt(0.7, 0.2); const [sx, sy] = pt(0.3, 0.76);
    return (
      <g className="sheet" style={{ "--i": i }}>
        <polygon className="edge" points={poly(8)} /><polygon className="edge" points={poly(4)} />
        <polygon className="top" points={poly(0)} />
        {lines.map(([p1, p2], k) => <path key={k} className="dl" d={`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`} />)}
        <path className="sh" transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} d="M0 -6 L6 -3.5 V1 C6 4 3 6 0 7.5 C-3 6 -6 4 -6 1 V-3.5 Z" />
        <path className="ck" transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`} d="M-2.6 0.4 L-0.6 2.4 L3 -1.6" />
        <T x={tx.toFixed(1)} y={ty.toFixed(1)} className="dtag" transform={`rotate(-20 ${tx.toFixed(1)} ${ty.toFixed(1)})`}>{label}</T>
      </g>
    );
  };
  return (
    <Pv kind="dead" vb="0 0 400 140">
      <defs>
        <linearGradient id="pvg-dead" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--orchid)" }} /><stop offset="1" style={{ stopColor: "var(--on-dark)" }} /></linearGradient>
        <linearGradient id="pvf-dead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.16 }} /><stop offset="1" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.05 }} /></linearGradient>
        <linearGradient id="pvc-dead" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--plum-2)" }} /><stop offset="1" style={{ stopColor: "var(--orchid)" }} /></linearGradient>
        <linearGradient id="pva-dead" gradientUnits="userSpaceOnUse" x1="204" y1="0" x2="244" y2="0"><stop offset="0" style={{ stopColor: "var(--plum-2)" }} /><stop offset="1" style={{ stopColor: "var(--rose)" }} /></linearGradient>
      </defs>
      <rect className="tile" x="20" y="14" width="170" height="104" rx="12" />
      <path className="hdr" d="M20 34 H190" />
      <rect className="ring" x="52" y="8" width="6" height="14" rx="3" /><rect className="ring" x="152" y="8" width="6" height="14" rx="3" />
      {order.slice(1).map((rc, i) => {
        const [x, y] = pos(rc), [px, py] = pos(order[i]);
        return <path key={i} className="conn" style={{ "--i": i + 1 }} d={`M${px + W / 2} ${py + H / 2} L${x + W / 2} ${y + H / 2}`} />;
      })}
      {cells.map(([r, c]) => {
        const [x, y] = pos([r, c]); const k = key(r, c); const on = idx.has(k); const isDue = r === due[0] && c === due[1];
        return <rect key={k} className={"dc" + (on ? " on" : "") + (isDue ? " due" : "")} style={on ? { "--i": idx.get(k) } : isDue ? { "--i": order.length } : undefined} x={x} y={y} width={W} height={H} rx="3.5" />;
      })}
      <path className="flag" d={`M${pos(due)[0] + 10} ${pos(due)[1] + 1} V${pos(due)[1] - 9} L${pos(due)[0] + 18} ${pos(due)[1] - 6} L${pos(due)[0] + 10} ${pos(due)[1] - 3}`} />
      <T x="105" y="134" className="lbl">Multi-Day Prep</T>
      <g className="arrow"><path className="ar" d="M204 68 H240 M232 60 L241 68 L232 76" /></g>
      {sheet(30, 30, "FPAR", 1)}
      {sheet(0, 0, "340B", 0)}
    </Pv>
  );
}

export const CARD_VISUALS = [VisualSystems, VisualManual, VisualLocations, VisualDeadline];

/* the handoff: four tiles (one per card) pulled together around one "unified view" core */
export function HandoffNode() {
  const nodes = [
    { x: 60, y: 38, sx: -60, sy: -22, label: "EHR", ly: 76, g: <><rect className="a" x="-4" y="-12" width="8" height="24" rx="2.5" /><rect className="a" x="-12" y="-4" width="24" height="8" rx="2.5" /></> },
    { x: 340, y: 38, sx: 60, sy: -22, label: "Pharmacy", ly: 76, g: <g transform="rotate(-40)"><rect className="am ol" x="-13" y="-6.5" width="26" height="13" rx="6.5" /><path className="a" d="M-6.5 -6.5 a6.5 6.5 0 0 0 0 13 h6.5 v-13 z" /></g> },
    { x: 60, y: 138, sx: -60, sy: 22, label: "Locations", ly: 176, g: <><path className="a" d="M0 11 C-9 0 -10 -3 -10 -6 a10 10 0 0 1 20 0 c0 3 -1 6 -10 17z" /><circle className="hole" cx="0" cy="-6" r="3.6" /></> },
    { x: 340, y: 138, sx: 60, sy: 22, label: "Regulatory", ly: 176, g: <><path className="a" d="M0 -12 L11 -8 V-1 C11 6 6 10 0 13 C-6 10 -11 6 -11 -1 V-8 Z" /><path className="ck" d="M-4.5 0 L-1 3.5 L5 -3" /></> },
  ];
  const links = ["M84 38 C140 38 140 86 172 88", "M316 38 C260 38 260 86 228 88", "M84 138 C140 138 140 98 172 96", "M316 138 C260 138 260 98 228 96"];
  return (
    <svg className="pv pv-hand" viewBox="0 0 400 190" aria-hidden="true" focusable="false" role="presentation">
      <defs>
        <linearGradient id="pvg-hand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--orchid)" }} /><stop offset="1" style={{ stopColor: "var(--on-dark)" }} /></linearGradient>
        <linearGradient id="pvf-hand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.16 }} /><stop offset="1" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.05 }} /></linearGradient>
      </defs>
      {links.map((d, i) => <path key={i} className="ln-h" d={d} />)}
      <g className="core">
        <circle className="ring2" cx="200" cy="92" r="42" /><circle className="halo" cx="200" cy="92" r="34" />
        <circle className="ring1" cx="200" cy="92" r="26" /><circle className="core-c" cx="200" cy="92" r="17" /><circle className="core-i" cx="200" cy="92" r="6" />
        <T x="200" y="152" className="lbl-c">Unified View</T>
      </g>
      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.x} ${n.y})`}>
          <g className="hn" data-sx={n.sx} data-sy={n.sy}>
            <rect className="tile" x="-23" y="-23" width="46" height="46" rx="12" />{n.g}
            <T x="0" y={n.ly - n.y} className="lbl">{n.label}</T>
          </g>
        </g>
      ))}
    </svg>
  );
}
