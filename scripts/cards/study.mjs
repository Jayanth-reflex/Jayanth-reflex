import { svgDoc, label, backdrop, wrap } from '../lib/svg.mjs';
import { figures } from './figures.mjs';

const LAYOUTS = {
  desktop: { W: 840, pad: 36, textW: 336, title: 28, body: 15.5, fig: { x: 430, y: 62, w: 374, h: 216 } },
  mobile: { W: 360, pad: 24, textW: 312, title: 27, body: 16, fig: { w: 312, h: 206 } },
};

/** One case study: the idea and the work in words, the result as a figure. */
export function studyCard(t, c, i, size) {
  const L = LAYOUTS[size];
  const out = [];
  const num = `${i + 1}`.padStart(2, '0');
  let y = 46;
  out.push(label(num, L.pad, y, { size: 15, weight: 600, fill: t.accent }), label(c.kind, L.pad + 28, y, { size: 15, fill: t.muted }));
  y += 42;
  for (const line of wrap(c.concept, L.textW, L.title, { weight: 700, tracking: -0.7 })) {
    out.push(label(line, L.pad, y, { size: L.title, weight: 700, tracking: -0.7, fill: t.fg }));
    y += L.title * 1.16;
  }
  y += 4;
  for (const [text, fill, weight] of [[c.challenge, t.muted, 400], [c.build, t.muted, 400], [c.result, t.fg, 600]]) {
    for (const line of wrap(text, L.textW, L.body, { weight })) {
      out.push(label(line, L.pad, y, { size: L.body, weight, fill }));
      y += L.body * 1.45;
    }
    y += 9;
  }
  const fig = { x: L.pad, y: y + 6, ...L.fig };
  const capY = fig.y + fig.h + 30;
  const H = Math.round(Math.max(y + 12, capY + 24));
  out.push(`<g transform="translate(${fig.x} ${fig.y})">${figures[c.figure](t, fig.w, fig.h)}</g>`);
  out.push(label(c.caption, fig.x, capY, { size: 14, fill: t.muted }));

  return svgDoc({
    width: L.W,
    height: H,
    title: c.concept,
    desc: `${c.kind}. ${c.challenge} ${c.build} ${c.result} Figure: ${c.caption}.`,
    body: `${backdrop(t, L.W, H)}\n${out.join('\n')}`,
  });
}
