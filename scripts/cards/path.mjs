import { svgDoc, label, backdrop, wrap, round } from '../lib/svg.mjs';
import { path } from '../content.mjs';

/** Career as one climbing line: each chapter widens what I am responsible for. */
export function pathCard(t, size) {
  const mobile = size === 'mobile';
  const W = mobile ? 360 : 840;
  const out = [];
  const chapter = (c, x, y, w) => {
    out.push(label(c.when, x, y, { size: 15, weight: 600, fill: t.accent }));
    y += 31;
    for (const line of wrap(c.title, w, 23, { weight: 700, tracking: -0.5 })) {
      out.push(label(line, x, y, { size: 23, weight: 700, tracking: -0.5, fill: t.fg }));
      y += 27;
    }
    y += 2;
    for (const line of wrap(c.text, w, 15.5)) {
      out.push(label(line, x, y, { size: 15.5, fill: t.muted }));
      y += 22.5;
    }
    out.push(label(c.role, x, y + 8, { size: 14, weight: 600, fill: t.fg }));
    return y + 8;
  };

  if (mobile) {
    let y = 48;
    const dots = [];
    for (const c of path) {
      dots.push(y - 5);
      y = chapter(c, 54, y, 282) + 52;
    }
    const H = Math.round(y - 22);
    const rail = `<path d="M28 ${dots[0]}V${dots.at(-1)}" stroke="${t.accent}" stroke-width="2"/>` + dots.map((d, i) => `<circle cx="28" cy="${d}" r="${5 + i * 1.5}" fill="${t.accent}"/>`).join('');
    return doc(t, W, H, `${rail}\n${out.join('\n')}`);
  }

  // Ridges swell from left to right; the ember line is the crest.
  const xs = [36, 304, 572];
  const crest = (x, k) => {
    const u = x / W;
    const rise = 96 * u ** 1.25;
    return 142 - (rise + 7 * Math.sin(x / 47) * (0.35 + u) + 4 * Math.sin(x / 19 + 1)) * (1 - k) + k * 26;
  };
  const line = (k, from = 1, to = W - 1) => {
    const pts = [];
    for (let x = from; x <= to; x += 7) pts.push(`${x} ${round(crest(x, k))}`);
    pts.push(`${to} ${round(crest(to, k))}`);
    return `M${pts.join('L')}`;
  };
  for (let k = 1; k <= 13; k++) out.push(`<path d="${line(k / 14)}" fill="none" stroke="${t.muted}" stroke-opacity="${round(0.55 - k * 0.035)}"/>`);
  out.push(`<path d="${line(0, xs[0] + 5, xs[2] + 5)}" fill="none" stroke="${t.accent}" stroke-width="2.5" stroke-linejoin="round"/>`);
  xs.forEach((x, i) => out.push(`<circle cx="${x + 5}" cy="${round(crest(x + 5, 0))}" r="${5 + i * 1.5}" fill="${t.accent}"/>`));
  const ends = path.map((c, i) => chapter(c, xs[i], 212, 232));
  return doc(t, W, Math.round(Math.max(...ends) + 34), out.join('\n'));
}

const doc = (t, W, H, body) =>
  svgDoc({
    width: W,
    height: H,
    title: 'The path so far',
    desc: path.map((c) => `${c.when}, ${c.role}: ${c.title}. ${c.text}`).join(' '),
    body: `${backdrop(t, W, H)}\n${body}`,
  });
