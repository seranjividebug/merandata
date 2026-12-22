// The "icon rail": one round icon per step, joined by a thin line that fills step by step. Used for the Problem cards,
// the How it works stages and the case reel, so every progress indicator on the healthcare pages looks the same.
// The fill (--f, 0 to 1) and the is-done / is-active classes are set by React (reel) or by GSAP straight on the DOM (scroll scenes).
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round" };
const Ic = ({ children }) => <svg viewBox="0 0 24 24" className="hc-rail-ic" aria-hidden="true" focusable="false" {...S}>{children}</svg>;

export const ICONS = {
  // the four problems
  systems: <Ic><rect x="3" y="3.5" width="7" height="7" rx="1.8" /><rect x="14" y="3.5" width="7" height="7" rx="1.8" /><rect x="8.5" y="13.5" width="7" height="7" rx="1.8" /></Ic>,
  sheet: <Ic><rect x="3.5" y="4" width="17" height="16" rx="2.4" /><path d="M3.5 9.5h17M3.5 14.8h17M9.2 4v16M14.8 4v16" /></Ic>,
  pins: <Ic><path d="M12 21s6-5.2 6-10.2a6 6 0 0 0-12 0C6 15.8 12 21 12 21z" /><circle cx="12" cy="10.6" r="2.2" /></Ic>,
  calendar: <Ic><rect x="3.5" y="5" width="17" height="15.5" rx="2.4" /><path d="M8 3v4M16 3v4M3.5 10h17M9 15.2l2.1 2.1 4-4.2" /></Ic>,
  // the five stages of how it works
  sources: <Ic><rect x="3.5" y="3.5" width="12" height="5.2" rx="1.6" /><rect x="8.5" y="9.4" width="12" height="5.2" rx="1.6" /><rect x="3.5" y="15.3" width="12" height="5.2" rx="1.6" /></Ic>,
  merge: <Ic><path d="M4 5h5a4 4 0 0 1 4 4v1M4 19h5a4 4 0 0 0 4-4v-1M13 12h7M17 8.8l3.2 3.2-3.2 3.2" /></Ic>,
  hub: <Ic><ellipse cx="12" cy="6" rx="7" ry="2.8" /><path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" /></Ic>,
  cube: <Ic><path d="M12 3l8 4.4v9.2L12 21l-8-4.4V7.4L12 3zM12 12.2l8-4.6M12 12.2v8.6M12 12.2L4 7.6" /></Ic>,
  bars: <Ic><path d="M4 20.5h16M7 20V12M12 20V5M17 20v-5.5" /></Ic>,
  // the five cases
  network: <Ic><circle cx="12" cy="12" r="2.6" /><circle cx="5" cy="6" r="1.8" /><circle cx="19" cy="6" r="1.8" /><circle cx="5" cy="18" r="1.8" /><circle cx="19" cy="18" r="1.8" /><path d="M6.4 7.2l3.6 3.3M17.6 7.2L14 10.5M6.4 16.8l3.6-3.3M17.6 16.8L14 13.5" /></Ic>,
  timeline: <Ic><path d="M3.5 12h17" /><circle cx="6.5" cy="12" r="1.9" /><circle cx="12" cy="12" r="1.9" /><circle cx="17.5" cy="12" r="1.9" /><path d="M6.5 7.5h5M12 16.5h5.5" /></Ic>,
  scan: <Ic><path d="M7 3.5h7l4 4v13H7z" /><path d="M14 3.5v4h4M3.5 12h17" /></Ic>,
  lock: <Ic><rect x="5" y="10.5" width="14" height="10" rx="2.4" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /><circle cx="12" cy="15.5" r="1.2" /></Ic>,
};

/**
 * items: [{ icon, label }]; active / done come from props (React-driven rails) or are overwritten by GSAP on the DOM.
 * onSelect makes each icon a button (aria-current on the active one); without it the rail is decoration.
 */
export default function IconRail({ items, active = 0, f, onSelect, vertical = false, onDark = false, small = false, label, names = false, className = "" }) {
  const fill = f === undefined ? (items.length > 1 ? active / (items.length - 1) : 0) : f;
  return (
    <div className={"hc-rail" + (vertical ? " is-v" : "") + (onDark ? " on-dark" : "") + (small ? " is-sm" : "") + (className ? " " + className : "")} style={{ "--f": fill, "--n": items.length }} data-rail {...(onSelect ? { role: "group", "aria-label": label } : { "aria-hidden": "true" })}>
      <span className="hc-rail-line" aria-hidden="true"><i /></span>
      <ol className="hc-rail-list">
        {items.map((it, i) => {
          const cls = "hc-rail-btn" + (i < active ? " is-done" : "") + (i === active ? " is-active" : "");
          return (
            <li key={it.label}>
              {onSelect
                ? <button type="button" className={cls} data-rail-btn aria-label={it.label} aria-current={i === active ? "step" : undefined} onClick={() => onSelect(i)}>{ICONS[it.icon]}</button>
                : <span className={cls} data-rail-btn>{ICONS[it.icon]}</span>}
            </li>
          );
        })}
      </ol>
      {names && <p className="hc-rail-names" aria-live="polite">{items.map((it, i) => <span key={it.label} data-rail-name className={i === active ? "is-on" : undefined}>{it.label}</span>)}</p>}
    </div>
  );
}
