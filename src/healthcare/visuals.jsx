// Coded product visuals (SVG). They are decorative: aria-hidden, and every label inside is client-only (see T in kit.jsx).
// All figures in the dashboards are SAMPLE values for illustration, not client data.
import { T } from "./kit";

const Svg = ({ vb, className, children }) => (
  <svg className={"viz " + (className || "")} viewBox={vb} aria-hidden="true" focusable="false" role="presentation">{children}</svg>
);

/* ---------- chart pieces ---------- */
function Bars({ data, x, y, w, h, cls = "f-hc", gap = 6, max }) {
  const m = max || Math.max(...data);
  const bw = (w - gap * (data.length - 1)) / data.length;
  return data.map((v, i) => {
    const bh = (v / m) * h;
    return <rect key={i} className={cls + " bar"} x={x + i * (bw + gap)} y={y + h - bh} width={bw} height={bh} rx="3" style={{ transformOrigin: `${x + i * (bw + gap) + bw / 2}px ${y + h}px`, "--i": i }} />;
  });
}
function Line({ data, x, y, w, h, cls = "s-plum", area }) {
  const m = Math.max(...data), n = data.length - 1;
  const pts = data.map((v, i) => [x + (i / n) * w, y + h - (v / m) * h]);
  const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  return (
    <>
      {area && <path className="f-hc-soft" d={`${d} L${x + w} ${y + h} L${x} ${y + h}Z`} />}
      <path className={cls + " line"} d={d} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
      <circle className="f-plum" cx={pts[n][0]} cy={pts[n][1]} r="4" />
    </>
  );
}
function Donut({ cx, cy, r, parts }) {
  const c = 2 * Math.PI * r;
  let off = 0;
  return parts.map(([share, cls], i) => {
    const len = (share / 100) * c;
    const el = <circle key={i} className={cls.replace("f-", "s-")} cx={cx} cy={cy} r={r} fill="none" strokeWidth="14" strokeDasharray={`${len - 2} ${c - len + 2}`} strokeDashoffset={-off} transform={`rotate(-90 ${cx} ${cy})`} />;
    off += len;
    return el;
  });
}
const Card = ({ x, y, w, h }) => <rect className="f-card" x={x} y={y} width={w} height={h} rx="12" />;
function Kpis({ items, y = 16 }) {
  const w = (488 - 12 * (items.length - 1)) / items.length;
  return items.map(([label, value], i) => {
    const x = 16 + i * (w + 12);
    return (
      <g key={label}>
        <Card x={x} y={y} w={w} h={62} />
        <T x={x + 12} y={y + 22} className="t-s">{label}</T>
        <T x={x + 12} y={y + 48} className="t-b">{value}</T>
      </g>
    );
  });
}

/* ---------- the four "What leaders see" dashboards (sample values) ---------- */
const DASH = {
  revenue: { k: [["Net revenue", "$4.7M"], ["Claims", "8.0K"], ["Reimbursed", "$548K"], ["Denial rate", "9.1%"]], a: [38, 52, 47, 66, 58, 74, 69, 88], b: [[38, "f-hc"], [27, "f-plum"], [20, "f-sky"], [15, "f-line"]], ta: "Revenue trend", tb: "Payer mix" },
  financial: { k: [["Revenue", "$125M"], ["Expenses", "$118M"], ["Margin", "7.4%"], ["vs budget", "+3.2%"]], a: [60, 66, 62, 72, 70, 80, 78, 90], b: [[48, "f-plum"], [30, "f-hc"], [22, "f-line"]], ta: "Budget vs actual", tb: "Cost split" },
  operational: { k: [["Encounters", "24.6K"], ["Capacity use", "71%"], ["Avg stay", "3.9 d"], ["Productivity", "96"]], a: [78, 54, 49, 66, 41, 72, 58, 63], b: [[71, "f-hc"], [29, "f-line"]], ta: "Capacity by facility", tb: "Utilisation" },
  quality: { k: [["Patients", "9,994"], ["Readmission", "5.8%"], ["Experience", "4.6"], ["Net revenue", "$10.1M"]], a: [58, 56, 54, 55, 53, 52, 54, 51], b: [[52, "f-hc"], [31, "f-sky"], [17, "f-plum"]], ta: "Readmission rate", tb: "Outcome mix" },
};
export function Dashboard({ kind = "revenue" }) {
  const d = DASH[kind];
  const line = kind === "quality" || kind === "financial";
  return (
    <Svg vb="0 0 520 330" className="viz-dash">
      <rect className="f-panel" x="0" y="0" width="520" height="330" rx="18" />
      <Kpis items={d.k} />
      <Card x="16" y="92" w="304" h="222" />
      <T x="32" y="118" className="t-s">{d.ta}</T>
      {line ? <Line data={d.a} x={34} y={136} w={268} h={150} area /> : <Bars data={d.a} x={34} y={136} w={268} h={150} />}
      <Card x="332" y="92" w="172" h="222" />
      <T x="348" y="118" className="t-s">{d.tb}</T>
      <Donut cx={418} cy={208} r={46} parts={d.b} />
      <T x="418" y="214" className="t-m" textAnchor="middle">{d.b[0][0]}%</T>
    </Svg>
  );
}

/* ---------- hero floating card ---------- */
export function HeroCard() {
  const bars = [40, 58, 50, 72, 64, 84, 78, 96];
  const bx = 34, bw = 13, gap = 8.4, by = 130, bh = 84;
  const tops = bars.map((v, i) => [bx + i * (bw + gap) + bw / 2, by + bh - (v / 96) * bh]);
  const trend = [30, 44, 38, 52, 47, 62, 58, 74].map((v, i) => [bx + i * (bw + gap) + bw / 2, by + bh - (v / 96) * bh]);
  const d = trend.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const spark = ["M0 12 C6 14 8 6 14 8 S22 12 28 4 S36 6 40 0", "M0 10 C6 12 8 4 14 8 S22 10 28 2 S36 8 40 3", "M0 12 C6 6 10 10 16 6 S24 8 28 8 S36 2 40 0"];
  const sparkCls = ["s-hc", "s-sky", "s-rose"];
  return (
    <Svg vb="0 0 360 250" className="viz-hero">
      <defs>
        <linearGradient id="hcg-p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--orchid)" }} /><stop offset="1" style={{ stopColor: "var(--navy-line)" }} /></linearGradient>
        <linearGradient id="hcf-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--navy-2)" }} /><stop offset="1" style={{ stopColor: "var(--navy)" }} /></linearGradient>
        <linearGradient id="hcf-t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--plum-2)", stopOpacity: 0.4 }} /><stop offset="1" style={{ stopColor: "var(--indigo)", stopOpacity: 0.28 }} /></linearGradient>
        <linearGradient id="hcg-t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--orchid)" }} /><stop offset="1" style={{ stopColor: "var(--on-dark)", stopOpacity: 0.6 }} /></linearGradient>
        <linearGradient id="hcb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--on-dark)" }} /><stop offset="1" style={{ stopColor: "var(--orchid)", stopOpacity: 0.65 }} /></linearGradient>
      </defs>
      <rect className="hc-glass-p" x="0.5" y="0.5" width="359" height="249" rx="18" />
      <T x="22" y="34" className="t-s on-dark">Executive view · sample data</T>
      {[["Patients", "24.6K"], ["Margin", "7.4%"], ["Denials", "9.1%"]].map(([l, v], i) => (
        <g key={l}>
          <rect className="hc-glass-t" x={20 + i * 112} y="48" width="104" height="56" rx="12" />
          <T x={30 + i * 112} y="68" className="t-xs on-dark">{l}</T>
          <T x={30 + i * 112} y="92" className="t-b on-dark">{v}</T>
          <path className={sparkCls[i] + " line"} d={spark[i]} fill="none" strokeWidth="1.8" strokeLinecap="round" transform={`translate(${78 + i * 112} 58)`} pathLength="1" />
        </g>
      ))}
      <rect className="hc-glass-t" x="20" y="116" width="200" height="112" rx="12" />
      {[142, 162, 182, 202].map((y) => <path key={y} className="hc-grid" d={`M30 ${y} H210`} />)}
      <Bars data={bars} x={bx} y={by} w={8 * bw + 7 * gap} h={bh} cls="f-hcg" gap={gap} />
      <path className="s-hc line" d={d} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
      {trend.filter((_, i) => i % 2 === 1).map(([x, y], i) => <circle key={i} className="f-hc node" cx={x} cy={y} r="2.6" style={{ "--i": i }} />)}
      <rect className="hc-glass-t" x="232" y="116" width="108" height="112" rx="12" />
      <Donut cx={286} cy={172} r={30} parts={[[48, "s-hc"], [30, "s-plum-l"], [22, "s-line-d"]]} />
    </Svg>
  );
}

/* ---------- HC Insights platform panel (page 2 hero) ---------- */
export function PlatformPanel({ labels, core }) {
  const pos = [[14, 14], [206, 14], [14, 186], [206, 186]];
  const links = ["M140 66 L196 118", "M232 66 L206 118", "M140 190 L196 150", "M232 190 L206 150"];
  return (
    <Svg vb="0 0 400 270" className="viz-platform">
      {links.map((d, i) => <path key={i} className="s-hc link" d={d} fill="none" strokeWidth="2" style={{ "--i": i }} pathLength="1" />)}
      {pos.map(([x, y], i) => (
        <g key={i} className="node" style={{ "--i": i }}>
          <rect className="f-card-dark" x={x} y={y} width="180" height="70" rx="12" />
          <circle className="f-hc" cx={x + 24} cy={y + 35} r="6" />
          <T x={x + 40} y={y + 31} className="t-s on-dark">{labels[i].split(" ").slice(0, 2).join(" ")}</T>
          <T x={x + 40} y={y + 49} className="t-s on-dark">{labels[i].split(" ").slice(2).join(" ")}</T>
        </g>
      ))}
      <g className="core">
        <rect className="f-core" x="110" y="104" width="180" height="62" rx="14" />
        <T x="200" y="132" className="t-m on-dark" textAnchor="middle">{core.split(" ").slice(0, 2).join(" ")}</T>
        <T x="200" y="150" className="t-m on-dark" textAnchor="middle">{core.split(" ").slice(2).join(" ")}</T>
      </g>
    </Svg>
  );
}

/* ---------- pinned scroll story: the five-stage flow ---------- */
export function FlowDiagram({ labels }) {
  const x = [20, 176, 332, 488, 644];
  const icon = [
    <g key="s">{[0, 1, 2].map((i) => <rect key={i} className="s-line-d" x="14" y={16 + i * 20} width="42" height="14" rx="4" fill="none" strokeWidth="2" />)}</g>,
    <g key="i"><path className="s-hc" d="M12 20h30l-8-8M44 50H14l8 8" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>,
    <g key="h"><ellipse className="s-hc" cx="34" cy="20" rx="22" ry="8" fill="none" strokeWidth="3" /><path className="s-hc" d="M12 20v32c0 4.5 10 8 22 8s22-3.5 22-8V20M12 36c0 4.5 10 8 22 8s22-3.5 22-8" fill="none" strokeWidth="3" /></g>,
    <g key="m"><rect className="s-hc" x="12" y="14" width="44" height="44" rx="8" fill="none" strokeWidth="3" /><path className="s-hc" d="M12 28h44M28 14v44" fill="none" strokeWidth="3" /></g>,
    <g key="a"><path className="s-hc" d="M12 56V34M28 56V20M44 56V28" strokeWidth="6" strokeLinecap="round" /></g>,
  ];
  return (
    <Svg vb="0 0 800 220" className="viz-flow">
      {x.slice(0, 4).map((px, i) => <line key={i} className="s-line-d conn" data-conn={i + 1} x1={px + 112} y1="86" x2={x[i + 1] - 4} y2="86" strokeWidth="2.5" strokeDasharray="5 6" />)}
      {x.map((px, i) => (
        <g key={i} className="stage" data-stage={i}>
          <rect className="f-card-dark" x={px} y="30" width="124" height="112" rx="16" />
          <g transform={`translate(${px + 30} 44)`}>{icon[i]}</g>
          <T x={px + 62} y="168" className="t-s on-dark" textAnchor="middle">{labels[i]}</T>
        </g>
      ))}
    </Svg>
  );
}

/* ---------- small animated diagrams for the six capability cards ---------- */
function Node({ x, y, w = 56, h = 34, label }) {
  return <g><rect className="f-card-dark" x={x} y={y} width={w} height={h} rx="8" /><T x={x + w / 2} y={y + h / 2 + 4} className="t-xs on-dark" textAnchor="middle">{label}</T></g>;
}
const Arrow = ({ x1, x2, y, i = 0 }) => <path className="s-hc flowline" d={`M${x1} ${y}H${x2}M${x2 - 6} ${y - 5}l6 5-6 5`} fill="none" strokeWidth="2" strokeLinecap="round" style={{ "--i": i }} />;
const ART = {
  replication: () => (<><g>{[0, 1, 2].map((i) => <rect key={i} className="f-card-dark" x="10" y={18 + i * 36} width="44" height="26" rx="6" />)}</g><Arrow x1={60} x2={96} y={67} /><Node x={102} y={50} w={56} label="SSIS" /><Arrow x1={164} x2={194} y={67} i={1} /><g><ellipse className="s-hc" cx="230" cy="52" rx="26" ry="9" fill="none" strokeWidth="2.5" /><path className="s-hc" d="M204 52v30c0 5 12 9 26 9s26-4 26-9V52" fill="none" strokeWidth="2.5" /></g><T x="230" y="112" className="t-xs on-dark" textAnchor="middle">ODS</T></>),
  etl: () => (<><g><ellipse className="s-line-d" cx="34" cy="52" rx="24" ry="9" fill="none" strokeWidth="2.5" /><path className="s-line-d" d="M10 52v30c0 5 11 9 24 9s24-4 24-9V52" fill="none" strokeWidth="2.5" /></g><T x="34" y="112" className="t-xs on-dark" textAnchor="middle">ODS</T><Arrow x1={66} x2={100} y={67} /><Node x={106} y={50} w={56} label="ETL" /><Arrow x1={168} x2={198} y={67} i={1} /><g>{[0, 1, 2].map((i) => <rect key={i} className="f-hc bar" x={206 + i * 18} y={92 - (i + 1) * 20} width="12" height={(i + 1) * 20 + 0} rx="3" style={{ "--i": i, transformOrigin: `${212 + i * 18}px 92px` }} />)}</g><T x="232" y="112" className="t-xs on-dark" textAnchor="middle">Curated</T></>),
  quality: () => (<><path className="s-hc shield" d="M120 14l44 14v34c0 28-20 44-44 54-24-10-44-26-44-54V28z" fill="none" strokeWidth="3" strokeLinejoin="round" /><path className="s-hc tick" d="M100 66l14 14 26-30" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />{[0, 1, 2].map((i) => <rect key={i} className="f-line-d" x={196} y={36 + i * 22} width={60 - i * 12} height="8" rx="4" />)}{[0, 1, 2].map((i) => <rect key={i} className="f-line-d" x={14} y={36 + i * 22} width={44 - i * 8} height="8" rx="4" />)}</>),
  dashboards: () => (<><rect className="f-card-dark" x="10" y="14" width="236" height="100" rx="12" /><Bars data={[30, 46, 38, 58, 50, 70]} x={24} y={26} w={100} h={74} cls="f-hc" gap={6} /><Line data={[20, 38, 30, 52, 46, 64]} x={140} y={30} w={90} h={60} cls="s-plum-l" /></>),
  reporting: () => (<><g><rect className="f-card-dark" x="14" y="16" width="86" height="92" rx="10" /><rect className="f-hc" x="14" y="16" width="86" height="20" rx="10" />{[0, 1, 2, 3].map((i) => <circle key={i} className="f-line-d" cx={32 + i * 18} cy="58" r="4" />)}{[0, 1, 2, 3].map((i) => <circle key={i} className="f-line-d" cx={32 + i * 18} cy="80" r="4" />)}</g><Arrow x1={110} x2={146} y={62} /><g><rect className="f-card-dark" x="154" y="22" width="40" height="52" rx="6" /><T x="174" y="52" className="t-xs on-dark" textAnchor="middle">PDF</T><rect className="f-card-dark" x="204" y="48" width="40" height="52" rx="6" /><T x="224" y="78" className="t-xs on-dark" textAnchor="middle">XLS</T></g></>),
  regulatory: () => (<>{["340B", "FPAR"].map((t, i) => (<g key={t} className="node" style={{ "--i": i }}><rect className="f-card-dark" x={16 + i * 124} y="30" width="108" height="56" rx="12" /><T x={38 + i * 124} y="64" className="t-m on-dark">{t}</T><circle className="f-hc" cx={96 + i * 124} cy="58" r="11" /><path d="M91 58l4 4 7-8" style={{ stroke: "var(--navy)" }} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>))}<rect className="f-line-d" x="16" y="100" width="232" height="6" rx="3" /><rect className="f-hc" x="16" y="100" width="170" height="6" rx="3" /></>),
};
export function CapArt({ kind }) {
  const Art = ART[kind];
  return <Svg vb="0 0 270 128" className="viz-cap"><Art /></Svg>;
}
