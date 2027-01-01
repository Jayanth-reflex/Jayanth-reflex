import { svgDoc, label, backdrop, round } from '../lib/svg.mjs';

const LAYOUTS = {
  desktop: { W: 840, pad: 36, cols: 4 },
  mobile: { W: 360, pad: 24, cols: 2 },
};
const TOP = 56;
const BASE = 186;

/** A year of contributions as one ridgeline, one point per week, with totals underneath. */
export function activityCard(t, data, size) {
  const L = LAYOUTS[size];
  const out = [];
  const weeks = [];
  data.days.forEach((d, i) => {
    weeks[Math.floor(i / 7)] ??= { start: d.date, count: 0 };
    weeks[Math.floor(i / 7)].count += d.count;
  });
  const peak = Math.max(...weeks.map((w) => w.count));
  const px = (i) => round(L.pad + (i / (weeks.length - 1)) * (L.W - L.pad * 2));
  const py = (n) => round(BASE - (n / peak) * (BASE - TOP));

  let lastMonth = -1;
  let lastX = -99;
  weeks.forEach((w, i) => {
    const d = new Date(w.start + 'T00:00:00Z');
    if (d.getUTCMonth() === lastMonth) return;
    lastMonth = d.getUTCMonth();
    if (px(i) - lastX < 52 || px(i) > L.W - L.pad - 24) return;
    lastX = px(i);
    out.push(label(d.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }), px(i), BASE + 24, { size: 13.5, fill: t.muted }));
  });

  // Monotone steps between weeks: control points sit level with their own point, so the curve never overshoots.
  let d = `M${px(0)} ${py(weeks[0].count)}`;
  for (let i = 1; i < weeks.length; i++) {
    const m = round((px(i - 1) + px(i)) / 2);
    d += `C${m} ${py(weeks[i - 1].count)} ${m} ${py(weeks[i].count)} ${px(i)} ${py(weeks[i].count)}`;
  }
  out.push(`<linearGradient id="under" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t.accent}" stop-opacity=".38"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></linearGradient>
<path d="${d}V${BASE}H${L.pad}Z" fill="url(#under)"/><path d="${d}" fill="none" stroke="${t.accent}" stroke-width="2"/>`);
  const at = weeks.findIndex((w) => w.count === peak);
  const flip = px(at) > L.W * 0.6;
  out.push(`<circle cx="${px(at)}" cy="${py(peak)}" r="4.5" fill="${t.accent}"/>`);
  out.push(label(`${peak} in one week`, px(at) + (flip ? -12 : 12), py(peak) + 5, { size: 15, weight: 600, fill: t.fg, anchor: flip ? 'end' : 'start' }));

  const tot = data.totals;
  const stats = [[tot.commits, 'commits'], [tot.pullRequests, 'pull requests'], [tot.issues, 'issues opened'], [tot.reposContributedTo, 'upstream repos']];
  stats.forEach(([n, name], i) => {
    const x = L.pad + ((i % L.cols) * (L.W - L.pad * 2)) / L.cols;
    const y = BASE + 74 + Math.floor(i / L.cols) * 66;
    out.push(label(n.toLocaleString('en-US'), x, y, { size: 30, weight: 700, tracking: -0.7, fill: t.fg }), label(name, x, y + 22, { size: 14, fill: t.muted }));
  });

  const H = BASE + 74 + (4 / L.cols - 1) * 66 + 48;
  return svgDoc({
    width: L.W,
    height: H,
    title: 'GitHub activity over the last 12 months',
    desc: stats.map(([n, name]) => `${n} ${name}`).join(', ') + `. Excludes ${tot.automatedExcluded} automated commits.`,
    body: `${backdrop(t, L.W, H)}\n${out.join('\n')}`,
  });
}
