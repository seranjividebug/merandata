// Coded overlays for the "case reel". Each one is a small animated SVG (viewBox 680 x 560) drawn over the graded photo.
// They are mounted only for the active slide and only in the browser, so they start from the beginning every time a case opens.
// `rm` = reduced motion: draw the finished picture, no travelling dots.
const VB = "0 0 680 560";

function Svg({ children, label }) {
  return <svg className="cv" viewBox={VB} preserveAspectRatio="xMidYMid meet" focusable="false" aria-hidden="true" data-label={label}>{children}</svg>;
}
const In = ({ d = 0, children, className = "" }) => <g className={"cv-in " + className} style={{ "--d": d + "s" }}>{children}</g>;
const Chip = ({ x, y, w = 128, h = 44, children, d = 0 }) => (
  <In d={d}><rect className="cv-chip" x={x} y={y} width={w} height={h} rx={h / 2} /><text className="cv-t" x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle">{children}</text></In>
);
const Dot = ({ path, dur = 2.4, begin = 0, rm }) => rm ? null : (
  <circle className="cv-dot" r="4.5"><animateMotion path={path} dur={dur + "s"} begin={begin + "s"} repeatCount="indefinite" /></circle>
);

/* 1  Enterprise data hub: five sources flow into one hub, then a dashboard appears */
function Hub({ rm }) {
  const src = ["EHR", "Pharmacy", "Dental", "HR", "Finance"];
  return (
    <Svg label="hub">
      {src.map((s, i) => { const y = 70 + i * 70; const p = `M164 ${y + 22} L420 232`; return (
        <g key={s}><In d={0.15 + i * 0.18}><path className="cv-ln" d={p} /></In><Chip x={36} y={y} d={i * 0.18}>{s}</Chip><Dot path={p} begin={1 + i * 0.35} rm={rm} /></g>
      ); })}
      <In d={1.2}><circle className="cv-ring" cx="470" cy="232" r="70" /><circle className="cv-ring r2" cx="470" cy="232" r="52" /><circle className="cv-core" cx="470" cy="232" r="38" /><text className="cv-t sm" x="470" y="237" textAnchor="middle">Data hub</text></In>
      <In d={2.2}>
        <rect className="cv-card" x="372" y="340" width="268" height="150" rx="16" />
        <text className="cv-t sm l" x="392" y="368">Unified dashboard</text>
        {[44, 70, 56, 92, 78].map((h, i) => <rect key={i} className="cv-bar" style={{ "--d": 2.6 + i * 0.12 + "s" }} x={394 + i * 34} y={470 - h} width="22" height={h} rx="5" />)}
        <path className="cv-line" d="M570 440 L590 420 L610 428 L628 396" />
      </In>
    </Svg>
  );
}

/* 2  HCP 360: nodes connect around one profile card */
function Hcp({ rm }) {
  const nodes = [["Clinical", 340, 84], ["Research", 576, 214], ["Payments", 486, 440], ["Social", 194, 440], ["Geo-location", 104, 214]];
  return (
    <Svg label="hcp">
      {[[200, 120], [480, 110], [610, 330], [90, 340], [340, 520], [560, 500]].map(([x, y], i) => <In key={i} d={0.5 + i * 0.2}><circle className="cv-tiny" cx={x} cy={y} r="5" /></In>)}
      {nodes.map(([s, x, y], i) => { const p = `M${x} ${y} L340 282`; return (
        <g key={s}><In d={0.2 + i * 0.25}><path className="cv-ln" d={p} /></In><Chip x={x - 56} y={y - 18} w={112} h={36} d={i * 0.25}>{s}</Chip><Dot path={p} begin={1.4 + i * 0.4} rm={rm} /></g>
      ); })}
      <In d={1.4}>
        <circle className="cv-pulse" cx="340" cy="282" r="64" />
        <rect className="cv-card strong" x="248" y="236" width="184" height="92" rx="18" />
        <circle className="cv-av" cx="290" cy="282" r="19" /><circle className="cv-avh" cx="290" cy="276" r="7" /><path className="cv-avb" d="M277 295 a13 11 0 0 1 26 0" />
        <text className="cv-t" x="322" y="279">360° view</text><rect className="cv-skel" x="322" y="290" width="86" height="6" rx="3" />
      </In>
    </Svg>
  );
}

/* 3  Patient journey: cohort bands grow along a timeline, 30 / 60 / 90 day markers light up */
function Journey() {
  const marks = [["Visit", 70], ["30 days", 250], ["60 days", 410], ["90 days", 570]];
  return (
    <Svg label="journey">
      {[["Cohort A", 240, 150], ["Cohort B", 400, 202], ["Cohort C", 560, 254]].map(([s, to, y], i) => (
        <g key={s}><rect className="cv-band" style={{ "--d": 0.3 + i * 0.35 + "s", "--w": to - 70 }} x="70" y={y} width={to - 70} height="32" rx="16" /><text className="cv-t sm l band-t" style={{ "--d": 0.9 + i * 0.35 + "s" }} x="88" y={y + 21}>{s}</text></g>
      ))}
      <In d={0.1}><path className="cv-axis" d="M70 340 L610 340" /></In>
      {marks.map(([s, x], i) => (
        <g key={s}>
          <path className="cv-tick" d={`M${x} 322 L${x} 340`} />
          <circle className="cv-mark" style={{ "--d": 0.4 + i * 0.8 + "s" }} cx={x} cy="340" r="10" />
          <text className="cv-t sm" x={x} y="378" textAnchor="middle">{s}</text>
        </g>
      ))}
      <In d={3.2}><rect className="cv-card" x="410" y="408" width="200" height="64" rx="14" /><text className="cv-t sm l" x="428" y="436">Repeatable cohort view</text><rect className="cv-skel" x="428" y="446" width="120" height="6" rx="3" /></In>
    </Svg>
  );
}

/* 4  AI survey: a report is scanned, fields are highlighted and fill the form */
function Survey({ rm }) {
  const rows = [118, 152, 186, 220, 254, 288, 322, 356];
  const hi = [[152, 150], [220, 150], [288, 150]];
  return (
    <Svg label="survey">
      <In><rect className="cv-doc" x="50" y="80" width="230" height="330" rx="14" /><rect className="cv-skel dk" x="70" y="98" width="110" height="9" rx="4.5" /></In>
      {rows.map((y) => <rect key={y} className="cv-skel dk" x="70" y={y} width={y % 68 === 0 ? 170 : 140} height="7" rx="3.5" />)}
      {hi.map(([y, w], i) => <In key={y} d={1 + i * 0.7}><rect className="cv-hi" x="64" y={y - 8} width={w + 24} height="24" rx="6" /></In>)}
      {!rm && <rect className="cv-scan" x="50" y="80" width="230" height="4" rx="2" />}
      {[0, 1, 2].map((i) => { const p = `M${240} ${hi[i][0] + 4} C 320 ${hi[i][0] + 4}, 340 ${126 + i * 80} , 410 ${126 + i * 80}`; return <g key={i}><In d={1.2 + i * 0.7}><path className="cv-ln" d={p} /></In><Dot path={p} begin={1.6 + i * 0.7} dur={1.6} rm={rm} /></g>; })}
      <In d={0.6}><circle className="cv-pulse" cx="340" cy="245" r="34" /><circle className="cv-core" cx="340" cy="245" r="24" /><text className="cv-t sm" x="340" y="250" textAnchor="middle">AI</text></In>
      <In d={0.3}><rect className="cv-card strong" x="410" y="80" width="230" height="330" rx="14" /><text className="cv-t sm l" x="430" y="108">Survey form</text></In>
      {[0, 1, 2, 3].map((i) => <g key={i}><rect className="cv-skel" x="430" y={130 + i * 70} width="70" height="6" rx="3" /><rect className="cv-field" x="430" y={142 + i * 70} width="190" height="26" rx="8" /><rect className="cv-fill" style={{ "--d": 1.8 + i * 0.7 + "s" }} x="436" y={149 + i * 70} width={i === 3 ? 90 : 150} height="12" rx="6" /></g>)}
    </Svg>
  );
}

/* 5  Legacy migration: data moves from an old box to a new secure platform */
function Migration({ rm }) {
  const path = "M214 270 L456 270";
  return (
    <Svg label="migration">
      <In><rect className="cv-old" x="40" y="190" width="174" height="160" rx="16" /><text className="cv-t sm l old-t" x="62" y="222">Legacy system</text>
        {[0, 1, 2].map((i) => <ellipse key={i} className="cv-oldd" cx="127" cy={262 + i * 22} rx="38" ry="9" />)}</In>
      <In d={0.4}><path className="cv-ln" d={path} /></In>
      {[0, 1, 2, 3, 4, 5].map((i) => <Dot key={i} path={path} dur={2} begin={0.8 + i * 0.33} rm={rm} />)}
      <In d={0.6}><rect className="cv-card strong" x="456" y="160" width="184" height="220" rx="18" /><text className="cv-t sm l" x="476" y="192">Secure platform</text>
        {[0, 1, 2].map((i) => <rect key={i} className="cv-skel" x="476" y={214 + i * 22} width={130 - i * 24} height="7" rx="3.5" />)}</In>
      <In d={2.6} className="cv-pop"><g transform="translate(548 322)"><rect className="cv-lock" x="-17" y="-4" width="34" height="26" rx="6" /><path className="cv-shackle" d="M-9 -4 v-8 a9 9 0 0 1 18 0 v8" /><circle cx="0" cy="9" r="3.2" fill="var(--navy)" /></g></In>
    </Svg>
  );
}

// Only the data-hub and multi-source overlays fit the four current cases; the cohort, survey and migration overlays are kept
// in this file but not shown, because their labels (cohorts, survey form, legacy system) do not describe the new cases.
const MAP = { "pharmacy-consolidation": Hub, "healthcare-pharmacy-integration": Hcp };
export const UNUSED_OVERLAYS = { Journey, Survey, Migration };
export function CaseOverlay({ id, rm }) { const C = MAP[id]; return C ? <C rm={rm} /> : null; }
