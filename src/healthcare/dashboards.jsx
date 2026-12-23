// Four sample BI dashboards for the "What leaders see" coverflow. Plain HTML + small inline SVG, sized in em so a panel scales with its
// width (see .dsh in healthcare.css). Every number is a sample value, labelled "Sample data" on the panel, and is rendered client-side
// only (ClientOnly), so none of it lands in the prerendered page as if it were content.
// `animate` is true for the panel that has just become active: the numbers count up and the charts draw in (CSS, under .is-active).
import { useEffect, useState } from "react";
import { ClientOnly } from "./kit";

const num = (v, dec = 0) => v.toFixed(dec);

/** A number that counts up from 0 when `animate` is set (and shows its final value otherwise, and under reduced motion). */
function CountUp({ to, dec = 0, pre = "", suf = "", animate }) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return undefined; }
    let raf = 0; const t0 = performance.now(); setV(0);
    const tick = (now) => { const k = Math.min(1, (now - t0) / 1100); setV(to * (1 - (1 - k) ** 3)); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animate, to]);
  return <>{pre}{num(v, dec)}{suf}</>;
}

const Spark = ({ pts }) => {
  const max = Math.max(...pts), min = Math.min(...pts);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${(i / (pts.length - 1)) * 40} ${15 - ((p - min) / (max - min || 1)) * 13}`).join(" ");
  return <svg className="dsh-spark" viewBox="0 0 40 16" preserveAspectRatio="none" aria-hidden="true"><path className="dsh-line" d={d} pathLength="1" fill="none" vectorEffect="non-scaling-stroke" /></svg>;
};

function Kpi({ l, to, dec, pre, suf, delta, good, spark, animate }) {
  return (
    <div className="dsh-kpi">
      <span className="dsh-l">{l}</span>
      <b className="dsh-v"><CountUp to={to} dec={dec} pre={pre} suf={suf} animate={animate} /></b>
      <span className={"dsh-d " + (good ? "is-good" : "is-bad")}>{delta > 0 ? "▲" : "▼"} {Math.abs(delta)}%</span>
      <Spark pts={spark} />
    </div>
  );
}

const Card = ({ title, className = "", children }) => (
  <div className={"dsh-card " + className}><span className="dsh-h">{title}</span><div className="dsh-cb">{children}</div></div>
);

/** Vertical bars (with an optional line over them). Values 0..1. */
function Columns({ data, line, labels }) {
  const n = data.length; const w = 100 / n;
  const d = line && line.map((p, i) => `${i ? "L" : "M"}${(i + 0.5) * w} ${100 - p * 92}`).join(" ");
  return (
    <div className="dsh-chart">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[25, 50, 75].map((y) => <path key={y} className="dsh-grid" d={`M0 ${y} H100`} vectorEffect="non-scaling-stroke" />)}
        {data.map((v, i) => <rect key={i} className="dsh-bar" style={{ "--i": i }} x={i * w + w * 0.16} y={100 - v * 92} width={w * 0.68} height={v * 92} rx="1.2" />)}
        {line && <path className="dsh-line dsh-line-2" d={d} pathLength="1" fill="none" vectorEffect="non-scaling-stroke" />}
      </svg>
      {labels && <div className="dsh-xl">{labels.map((x) => <span key={x}>{x}</span>)}</div>}
    </div>
  );
}

/** A line (and soft area) chart. Values 0..1. */
function LineChart({ data, labels }) {
  const n = data.length; const pt = (p, i) => [(i / (n - 1)) * 100, 100 - p * 86];
  const d = data.map((p, i) => { const [x, y] = pt(p, i); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ");
  return (
    <div className="dsh-chart">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[25, 50, 75].map((y) => <path key={y} className="dsh-grid" d={`M0 ${y} H100`} vectorEffect="non-scaling-stroke" />)}
        <path className="dsh-area" d={`${d} L100 100 L0 100 Z`} />
        <path className="dsh-line" d={d} pathLength="1" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      {labels && <div className="dsh-xl">{labels.map((x) => <span key={x}>{x}</span>)}</div>}
    </div>
  );
}

/** A donut with a centre label. share 0..100. */
function Donut({ share, label, legend }) {
  return (
    <div className="dsh-donut-wrap">
      <div className="dsh-donut">
        <svg viewBox="0 0 36 36" aria-hidden="true">
          <circle className="dsh-ring" cx="18" cy="18" r="14" />
          <circle className="dsh-arc" cx="18" cy="18" r="14" pathLength="100" strokeDasharray={`${share} ${100 - share}`} transform="rotate(-90 18 18)" />
          <circle className="dsh-arc dsh-arc-2" cx="18" cy="18" r="14" pathLength="100" strokeDasharray={`${share * 0.55} ${100 - share * 0.55}`} strokeDashoffset={-share} transform="rotate(-90 18 18)" />
        </svg>
        <b>{label}</b>
      </div>
      {legend && <ul className="dsh-legend">{legend.map(([c, t]) => <li key={t}><i className={"dsh-sw s" + c} />{t}</li>)}</ul>}
    </div>
  );
}

/** A half-circle gauge. value 0..100. */
function Gauge({ value, label }) {
  return (
    <div className="dsh-gauge">
      <svg viewBox="0 0 40 24" aria-hidden="true">
        <path className="dsh-ring" d="M5 20 A15 15 0 0 1 35 20" pathLength="100" />
        <path className="dsh-arc" d="M5 20 A15 15 0 0 1 35 20" pathLength="100" strokeDasharray={`${value} 100`} />
      </svg>
      <b>{label}</b>
    </div>
  );
}

/** Ranked list with a bar behind each row. */
function Ranked({ rows }) {
  return (
    <ul className="dsh-rank">
      {rows.map(([name, v, txt], i) => <li key={name}><span>{name}</span><i className="dsh-hbar" style={{ "--i": i, "--w": v }} /><b>{txt}</b></li>)}
    </ul>
  );
}

function Table({ head, rows, dots }) {
  return (
    <table className="dsh-table">
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (dots && i === r.length - 1 ? <td key={i}><i className={"dsh-dot " + c} /></td> : <td key={i}>{c}</td>))}</tr>)}</tbody>
    </table>
  );
}

const Frame = ({ name, animate, children }) => (
  <div className={"dsh" + (animate ? " is-fresh" : "")}>
    <header className="dsh-top"><b>{name}</b><span className="dsh-chip">Last 12 months</span><span className="dsh-tag">Sample data</span></header>
    {children}
  </div>
);

const M12 = [0.42, 0.5, 0.46, 0.58, 0.54, 0.66, 0.62, 0.74, 0.7, 0.82, 0.78, 0.92];
const MLBL = ["Jan", "Mar", "May", "Jul", "Sep", "Nov"];

function Revenue({ animate }) {
  return (
    <Frame name="Revenue performance" animate={animate}>
      <div className="dsh-kpis">
        <Kpi l="Net revenue" to={4.7} dec={1} pre="$" suf="M" delta={4.2} good spark={[3, 4, 3.6, 5, 4.6, 6, 7]} animate={animate} />
        <Kpi l="Claims" to={8.0} dec={1} suf="K" delta={2.1} good spark={[4, 5, 5, 6, 5.5, 6.5, 7]} animate={animate} />
        <Kpi l="Reimbursed" to={548} pre="$" suf="K" delta={1.4} good spark={[5, 4.5, 5.5, 5, 6, 6.2, 6.8]} animate={animate} />
        <Kpi l="Denial rate" to={9.1} dec={1} suf="%" delta={-0.8} good spark={[7, 6.6, 6.8, 6, 5.6, 5.2, 4.8]} animate={animate} />
      </div>
      <div className="dsh-body">
        <Card title="Revenue trend"><Columns data={M12} line={M12.map((v) => v * 0.9 - 0.04)} labels={MLBL} /></Card>
        <Card title="Payer mix"><Donut share={38} label="38%" legend={[[1, "Medicare"], [2, "Commercial"], [3, "Other"]]} /></Card>
        <Card title="Top 5 payers" className="dsh-wide">
          <Table head={["Payer", "Net revenue", "Claims", "Reimbursed", "Denial rate"]} rows={[["Medicare", "$1.8M", "3.1K", "$212K", "7.4%"], ["Commercial A", "$1.2M", "2.0K", "$141K", "8.8%"], ["Medicaid", "$0.9M", "1.6K", "$98K", "10.6%"], ["Commercial B", "$0.5M", "0.8K", "$57K", "9.3%"], ["Self-pay", "$0.3M", "0.5K", "$40K", "12.1%"]]} />
        </Card>
      </div>
    </Frame>
  );
}

function Financial({ animate }) {
  const bva = [[0.62, 0.68], [0.5, 0.46], [0.72, 0.78], [0.38, 0.36], [0.56, 0.6]];
  return (
    <Frame name="Financial performance" animate={animate}>
      <div className="dsh-kpis">
        <Kpi l="Revenue" to={12.4} dec={1} pre="$" suf="M" delta={3.6} good spark={[4, 5, 4.8, 5.6, 6, 6.4, 7]} animate={animate} />
        <Kpi l="Operating margin" to={7.4} dec={1} suf="%" delta={0.6} good spark={[5, 5.4, 5.2, 6, 6.2, 6.8, 7.2]} animate={animate} />
        <Kpi l="Budget variance" to={2.1} dec={1} suf="%" delta={-0.4} good spark={[6, 5.6, 5.8, 5, 4.6, 4.2, 3.8]} animate={animate} />
        <Kpi l="Labour cost" to={54} suf="%" delta={1.1} spark={[4, 4.4, 4.2, 5, 5.4, 5.2, 6]} animate={animate} />
      </div>
      <div className="dsh-body">
        <Card title="Budget vs actual by department">
          <div className="dsh-chart dsh-pairs">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {[25, 50, 75].map((y) => <path key={y} className="dsh-grid" d={`M0 ${y} H100`} vectorEffect="non-scaling-stroke" />)}
              {bva.map(([b, a], i) => (
                <g key={i}>
                  <rect className="dsh-bar dsh-bar-2" style={{ "--i": i }} x={i * 20 + 3} y={100 - b * 92} width="7" height={b * 92} rx="1" />
                  <rect className="dsh-bar" style={{ "--i": i + 0.5 }} x={i * 20 + 11} y={100 - a * 92} width="7" height={a * 92} rx="1" />
                </g>
              ))}
            </svg>
            <div className="dsh-xl">{["Surgery", "Emergency", "Imaging", "Pharmacy", "Clinics"].map((x) => <span key={x}>{x}</span>)}</div>
          </div>
        </Card>
        <Card title="Operating margin trend"><LineChart data={[0.4, 0.46, 0.44, 0.52, 0.5, 0.58, 0.56, 0.64, 0.62, 0.7, 0.68, 0.76]} labels={["Jan", "Jun", "Dec"]} /></Card>
        <Card title="Labour cost by department" className="dsh-wide">
          <Ranked rows={[["Surgery", 0.92, "$2.1M"], ["Emergency", 0.78, "$1.8M"], ["Clinics", 0.62, "$1.4M"], ["Imaging", 0.44, "$1.0M"], ["Pharmacy", 0.3, "$0.7M"]]} />
        </Card>
      </div>
    </Frame>
  );
}

function Operational({ animate }) {
  return (
    <Frame name="Operational performance" animate={animate}>
      <div className="dsh-kpis">
        <Kpi l="Bed occupancy" to={78} suf="%" delta={2.4} good spark={[5, 5.4, 5.2, 6, 6.4, 6.2, 7]} animate={animate} />
        <Kpi l="Avg length of stay" to={4.2} dec={1} suf=" days" delta={-3.1} good spark={[7, 6.6, 6.8, 6, 5.8, 5.4, 5]} animate={animate} />
        <Kpi l="Patients per day" to={312} delta={1.8} good spark={[4, 4.8, 4.4, 5.4, 5.8, 6, 6.6]} animate={animate} />
        <Kpi l="Avg wait" to={24} suf=" min" delta={-5.2} good spark={[7, 6.4, 6.6, 5.8, 5.2, 4.8, 4.2]} animate={animate} />
      </div>
      <div className="dsh-body">
        <Card title="Capacity by facility">
          <Ranked rows={[["Main campus", 0.86, "86%"], ["North hospital", 0.74, "74%"], ["South hospital", 0.68, "68%"], ["East clinic", 0.57, "57%"], ["Urgent care", 0.49, "49%"]]} />
        </Card>
        <Card title="Utilisation"><Gauge value={78} label="78%" /></Card>
        <Card title="Patient throughput by hour" className="dsh-wide">
          <Columns data={[0.2, 0.34, 0.52, 0.7, 0.84, 0.92, 0.88, 0.8, 0.86, 0.74, 0.6, 0.4]} labels={["6am", "9am", "12pm", "3pm", "6pm", "9pm"]} />
        </Card>
      </div>
    </Frame>
  );
}

function Quality({ animate }) {
  return (
    <Frame name="Quality and outcomes" animate={animate}>
      <div className="dsh-kpis">
        <Kpi l="Readmission rate" to={11.2} dec={1} suf="%" delta={-0.9} good spark={[7, 6.8, 6.6, 6, 5.8, 5.2, 4.8]} animate={animate} />
        <Kpi l="Patient experience" to={4.5} dec={1} suf="/5" delta={0.2} good spark={[4, 4.4, 4.6, 5, 5.2, 5.6, 6]} animate={animate} />
        <Kpi l="Safety events" to={3} delta={-25} good spark={[7, 6, 6.4, 5, 4.4, 3.8, 3]} animate={animate} />
        <Kpi l="Hand hygiene" to={96} suf="%" delta={1.2} good spark={[5, 5.2, 5.6, 5.8, 6, 6.4, 6.8]} animate={animate} />
      </div>
      <div className="dsh-body">
        <Card title="Readmission rate trend"><LineChart data={[0.78, 0.74, 0.76, 0.7, 0.68, 0.64, 0.66, 0.6, 0.56, 0.58, 0.52, 0.48]} labels={["Jan", "Jun", "Dec"]} /></Card>
        <Card title="Patient experience score"><Donut share={90} label="4.5" /></Card>
        <Card title="Quality indicators" className="dsh-wide">
          <Table dots head={["Indicator", "Rate", "Target", "Status"]} rows={[["Hand hygiene", "96%", "95%", "g"], ["Medication reconciliation", "91%", "92%", "a"], ["Sepsis bundle", "84%", "90%", "r"], ["Falls per 1,000 days", "2.1", "2.5", "g"], ["Discharge follow-up", "88%", "90%", "a"]]} />
          <p className="dsh-key"><i className="dsh-dot g" />On target <i className="dsh-dot a" />Watch <i className="dsh-dot r" />Action</p>
        </Card>
      </div>
    </Frame>
  );
}

const BY_KIND = { revenue: Revenue, financial: Financial, operational: Operational, quality: Quality };

/** One dashboard panel's content. Client-only; `animate` replays the count-up and draw-in. */
export default function DashboardPanel({ kind, animate }) {
  const View = BY_KIND[kind];
  return <ClientOnly><View animate={animate} /></ClientOnly>;
}
