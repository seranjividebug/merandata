// The brand colours and font, read from the site's own CSS variables so the scene never drifts from the palette.
// The literals are only a fallback if a variable is missing.
const FALLBACK = { "--navy": "#0C1230", "--navy-2": "#151C42", "--indigo": "#1E2A6B", "--plum-2": "#5A2390", "--orchid": "#7A3A9E", "--rose": "#EC5FAE", "--on-dark": "#C9B3EA" };
export function readTokens() {
  const cs = getComputedStyle(document.documentElement);
  const g = (n) => cs.getPropertyValue(n).trim() || FALLBACK[n];
  return {
    navy: g("--navy"), navy2: g("--navy-2"), indigo: g("--indigo"), plum2: g("--plum-2"), orchid: g("--orchid"), rose: g("--rose"), onDark: g("--on-dark"),
    font: getComputedStyle(document.body).fontFamily || "sans-serif",
  };
}
