import { svgDoc, esc, textWidth, round } from '../lib/svg.mjs';

// The phone version shows the last 26 weeks so the cells and labels stay readable.
const LAYOUTS = {
  desktop: { W: 840, weeks: Infinity, cell: 11, step: 14, gridX: 64, label: 12, statCols: 4 },
  mobile: { W: 360, weeks: 26, cell: 9, step: 11.2, gridX: 52, label: 12, statCols: 2 },
};
const GRID_Y = 48;

/**
 * Five intensity levels on a log scale. Daily counts are heavily skewed and often tied, so
 * quantile cuts collapse; a log scale capped at the 95th percentile keeps the steps visible.
 */
function levels(days) {
  const counts = days.map((d) => d.count).filter((c) => c > 0).sort((a, b) => a - b);
  const cap = counts[Math.floor(0.95 * (counts.length - 1))] || 1;
  return (c) => (c === 0 ? 0 : Math.max(1, Math.min(5, Math.ceil((5 * Math.log1p(c)) / Math.log1p(cap)))));
}

/** Contribution calendar for the last year, with totals underneath. */
export function activityCard(t, data, size) {
  const L = LAYOUTS[size];
  const level = levels(data.days);
  const out = [];

  // Pad the first week so rows line up with weekdays (0 = Sunday).
  const firstDow = new Date(data.days[0].date + 'T00:00:00Z').getUTCDay();
  const all = data.days.map((d, i) => ({ ...d, col: Math.floor((i + firstDow) / 7), row: (i + firstDow) % 7 }));
  const skip = Math.max(0, all.at(-1).col + 1 - L.weeks);
  const cells = all.filter((c) => c.col >= skip).map((c) => ({ ...c, col: c.col - skip }));
  const cols = cells.at(-1).col + 1;
  const small = (str, x, y, anchor = 'start') =>
    out.push(`<text class="s" x="${round(x)}" y="${round(y)}" font-size="${L.label}" fill="${t.muted}" text-anchor="${anchor}">${esc(str)}</text>`);

  // Month labels at the first column of each month, skipping any that would collide with the next one.
  const months = [];
  for (const c of cells) {
    const m = new Date(c.date + 'T00:00:00Z').getUTCMonth();
    if (c.row === 0 && m !== months.at(-1)?.m) months.push({ m, col: c.col });
  }
  months.forEach(({ m, col }, i) => {
    if ((months[i + 1]?.col ?? cols) - col < 3) return;
    small(new Date(Date.UTC(2000, m, 1)).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }), L.gridX + col * L.step, GRID_Y - 12);
  });
  for (const [row, label] of [[1, 'Mon'], [3, 'Wed'], [5, 'Fri']]) small(label, 20, GRID_Y + row * L.step + L.cell - 1);
  for (const c of cells) {
    out.push(`<rect x="${round(L.gridX + c.col * L.step)}" y="${round(GRID_Y + c.row * L.step)}" width="${L.cell}" height="${L.cell}" rx="2.5" fill="${t.heat[level(c.count)]}"/>`);
  }

  // Legend
  const ly = GRID_Y + 7 * L.step + 14;
  const right = L.W - 20;
  const lx = right - textWidth('more', L.label) - 6 - 6 * L.step;
  small('less', lx - 6, ly + L.cell, 'end');
  t.heat.forEach((c, i) => out.push(`<rect x="${round(lx + i * L.step)}" y="${ly}" width="${L.cell}" height="${L.cell}" rx="2.5" fill="${c}"/>`));
  small('more', right, ly + L.cell, 'end');
  small(size === 'mobile' ? 'last 26 weeks' : 'last 12 months', 20, ly + L.cell);

  // Totals
  const tot = data.totals;
  const stats = [
    [tot.commits, 'commits'],
    [tot.pullRequests, 'pull requests'],
    [tot.issues, 'issues opened'],
    [tot.reposContributedTo, 'upstream repos'],
  ];
  const sy = ly + 32;
  out.push(`<path d="M1 ${sy}H${L.W - 1}" stroke="${t.line}"/>`);
  stats.forEach(([n, label], i) => {
    const x = round(20 + ((i % L.statCols) * (L.W - 40)) / L.statCols);
    const y = sy + 38 + Math.floor(i / L.statCols) * 64;
    out.push(`<text class="s" x="${x}" y="${y}" font-size="26" font-weight="700" letter-spacing="-.5" fill="${t.fg}">${n.toLocaleString('en-US')}</text>`);
    small(`${label}, 12 months`.replace(size === 'mobile' ? '' : ', 12 months', ''), x, y + 20);
  });

  const H = round(sy + 38 + (4 / L.statCols - 1) * 64 + 40);
  return svgDoc({
    width: L.W,
    height: H,
    title: 'GitHub activity over the last 12 months',
    desc: stats.map(([n, label]) => `${n} ${label}`).join(', ') + `. Excludes ${tot.automatedExcluded} automated commits.`,
    body: `<rect x=".5" y=".5" width="${L.W - 1}" height="${H - 1}" rx="13.5" fill="none" stroke="${t.line}"/>
${out.join('\n')}`,
  });
}
