// The four small coded visuals of "The problem" cards, and the node they pull together into at the end.
// Pure SVG + CSS, no text, all aria-hidden. Each shows its final state by default; under .is-motion the CSS
// plays it once when its card gets .is-play. Only transform and opacity are animated (see healthcare.css, ".pv").

const Pv = ({ kind, children }) => (
  <svg className={"pv pv-" + kind} viewBox="0 0 320 140" aria-hidden="true" focusable="false" role="presentation">{children}</svg>
);

/* 01 three systems drifting apart, links broken */
export function VisualSystems() {
  const blocks = [
    { x: 138, y: 80, dx: -84, dy: 6, icon: <><rect className="a" x="-3" y="-11" width="6" height="22" rx="2" /><rect className="a" x="-11" y="-3" width="22" height="6" rx="2" /></> },
    { x: 160, y: 56, dx: 0, dy: -8, icon: <><rect className="am" x="-12" y="-6" width="24" height="12" rx="6" transform="rotate(-35)" /><path className="as" d="M-1 -9 L3 9" /></> },
    { x: 182, y: 80, dx: 84, dy: 6, icon: <><circle className="am" cx="0" cy="0" r="11" /><rect className="a" x="-6" y="-1" width="3.5" height="7" rx="1" /><rect className="a" x="-1" y="-5" width="3.5" height="11" rx="1" /><rect className="a" x="4" y="-8" width="3.5" height="14" rx="1" /></> },
  ];
  return (
    <Pv kind="systems">
      <g className="links">
        <path className="dash" d="M78 84 L136 56" /><path className="dash" d="M184 56 L242 84" /><path className="dash" d="M54 116 Q160 144 266 116" />
        <g className="cut"><path d="M104 66 l8 8 m0 -8 l-8 8" /><path d="M208 66 l8 8 m0 -8 l-8 8" /><path d="M156 88 l8 12 m0 -12 l-8 12" /></g>
      </g>
      {blocks.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y})`}>
          <g className="blk" style={{ "--dx": b.dx + "px", "--dy": b.dy + "px" }}>
            <rect className="b" x="-26" y="-26" width="52" height="52" rx="12" />
            {b.icon}
          </g>
        </g>
      ))}
    </Pv>
  );
}

/* 02 a spreadsheet filling in by hand, a person and a clock */
export function VisualManual() {
  const cells = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) cells.push({ r, c, on: (r + c * 2) % 3 !== 0 });
  let k = -1;
  return (
    <Pv kind="manual">
      <rect className="b" x="14" y="10" width="236" height="120" rx="10" />
      {cells.map(({ r, c, on }) => {
        const i = on ? ++k : 0;
        return <rect key={r + "-" + c} className={on ? "cell on" : "cell"} style={on ? { "--i": i } : undefined} x={22 + c * 28} y={18 + r * 28} width="24" height="22" rx="4" />;
      })}
      <g transform="translate(284 44)"><circle className="a" cx="0" cy="-8" r="9" /><path className="a" d="M-16 18 q0 -18 16 -18 q16 0 16 18 z" /></g>
      <circle className="b2" cx="284" cy="104" r="17" /><path className="as" d="M284 94 V104" />
      <path className="as hand" d="M284 104 L293 104" style={{ transformOrigin: "284px 104px" }} />
    </Pv>
  );
}

/* 03 three locations, three mismatched charts */
export function VisualLocations() {
  const pin = <><path className="a" d="M0 0 C-12 -14 -14 -20 -14 -26 a14 14 0 0 1 28 0 c0 6 -2 12 -14 26z" /><circle className="hole" cx="0" cy="-26" r="5" /></>;
  return (
    <Pv kind="loc">
      <g transform="translate(58 0)"><g className="drop" style={{ "--i": 0 }}><g transform="translate(0 36)">{pin}</g></g>
        <g className="chart" style={{ "--i": 0 }} transform="translate(-34 52) rotate(-3)"><rect className="b" width="68" height="62" rx="8" />
          {[16, 30, 22, 40].map((h, j) => <rect key={j} className="a bar" style={{ "--j": j }} x={10 + j * 14} y={54 - h} width="9" height={h} rx="2" />)}</g></g>
      <g transform="translate(160 0)"><g className="drop" style={{ "--i": 1 }}><g transform="translate(0 28)">{pin}</g></g>
        <g className="chart" style={{ "--i": 1 }} transform="translate(-34 70) rotate(2)"><rect className="b" width="68" height="58" rx="8" />
          <path className="as ln" d="M8 44 L22 30 L34 38 L48 16 L60 24" /></g></g>
      <g transform="translate(262 0)"><g className="drop" style={{ "--i": 2 }}><g transform="translate(0 40)">{pin}</g></g>
        <g className="chart" style={{ "--i": 2 }} transform="translate(-34 58) rotate(-1.5)"><rect className="b" width="68" height="66" rx="8" />
          <circle className="am" cx="34" cy="34" r="19" /><path className="a" d="M34 34 L34 15 A19 19 0 0 1 51 43 Z" /></g></g>
    </Pv>
  );
}

/* 04 calendar days running out, documents piling up */
export function VisualDeadline() {
  const days = Array.from({ length: 28 }, (_, i) => i);
  return (
    <Pv kind="dead">
      <rect className="b" x="14" y="12" width="146" height="116" rx="10" />
      <rect className="bar-h" x="14" y="12" width="146" height="20" rx="10" />
      {days.map((i) => (
        <rect key={i} className={"day" + (i < 17 ? " past" : "") + (i === 21 ? " due" : "")} style={{ "--i": i }} x={24 + (i % 7) * 19} y={42 + Math.floor(i / 7) * 21} width="14" height="14" rx="3" />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} className="sheet" style={{ "--i": i }}>
          <rect className="b3" x={196 + (i % 2) * 5} y={112 - i * 16} width="96" height="14" rx="4" />
          <rect className="a" x={204 + (i % 2) * 5} y={117 - i * 16} width={40 + (i % 3) * 14} height="4" rx="2" />
        </g>
      ))}
    </Pv>
  );
}

export const CARD_VISUALS = [VisualSystems, VisualManual, VisualLocations, VisualDeadline];

/* the handoff: four small shapes (one per card) pulled together around one core node */
export function HandoffNode() {
  const nodes = [
    { x: 108, y: 56, sx: -90, sy: -34, g: <><rect className="a" x="-2.5" y="-8" width="5" height="16" rx="1.5" /><rect className="a" x="-8" y="-2.5" width="16" height="5" rx="1.5" /></> },
    { x: 212, y: 56, sx: 92, sy: -30, g: <><rect className="a" x="-8" y="-8" width="6" height="6" rx="1.5" /><rect className="a" x="2" y="-8" width="6" height="6" rx="1.5" /><rect className="a" x="-8" y="2" width="6" height="6" rx="1.5" /><rect className="am" x="2" y="2" width="6" height="6" rx="1.5" /></> },
    { x: 108, y: 124, sx: -84, sy: 40, g: <path className="a" d="M0 9 C-7 0 -8 -3 -8 -5 a8 8 0 0 1 16 0 c0 2 -1 5 -8 14z" /> },
    { x: 212, y: 124, sx: 86, sy: 36, g: <><rect className="a" x="-8" y="-7" width="16" height="4" rx="1.5" /><rect className="a" x="-8" y="-1" width="16" height="4" rx="1.5" /><rect className="a" x="-8" y="5" width="16" height="4" rx="1.5" /></> },
  ];
  return (
    <svg className="pv pv-hand" viewBox="0 0 320 180" aria-hidden="true" focusable="false" role="presentation">
      {nodes.map((n, i) => <path key={i} className="ln-h" d={`M160 90 L${n.x} ${n.y}`} />)}
      <g className="core"><circle className="halo" cx="160" cy="90" r="30" /><circle className="core-c" cx="160" cy="90" r="20" /><circle className="core-i" cx="160" cy="90" r="6" /></g>
      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.x} ${n.y})`}>
          <g className="hn" data-sx={n.sx} data-sy={n.sy}><circle className="b" r="19" />{n.g}</g>
        </g>
      ))}
    </svg>
  );
}
