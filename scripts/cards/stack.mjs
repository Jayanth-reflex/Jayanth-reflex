import { svgDoc, label, backdrop, textWidth, round } from '../lib/svg.mjs';
import { stack } from '../content.mjs';

const LAYOUTS = {
  desktop: { CHIP: { h: 30, gap: 6, size: 12.5, pad: 9 }, W: 840, rail: 36, labelX: 60, chipX: 202, right: 814, above: 0, pad: 15 },
  mobile: { CHIP: { h: 30, gap: 8, size: 13.5, pad: 12 }, W: 360, rail: 24, labelX: 46, chipX: 46, right: 344, above: 50, pad: 16 },
};

/** The toolset as the layers one request passes through. Filled chips are daily drivers; a spark traces the request. */
export function stackCard(t, size) {
  const L = LAYOUTS[size];
  const { CHIP } = L;
  const out = [];
  const nodes = [];
  let y = 62;
  out.push(label('One request, top to bottom', L.labelX, 38, { size: 15, weight: 600, fill: t.fg }));
  if (size === 'desktop') out.push(label('Filled = daily drivers', L.right, 38, { size: 14, fill: t.muted, anchor: 'end' }));

  stack.forEach((band, i) => {
    const rows = [[]];
    let x = L.chipX;
    for (const item of [...band.core, ...band.items.filter((n) => !band.core.includes(n))]) {
      const w = textWidth(item, CHIP.size, { mono: true }) + CHIP.pad * 2;
      if (x + w > L.right) {
        rows.push([]);
        x = L.chipX;
      }
      rows.at(-1).push({ item, x, w });
      x += w + CHIP.gap;
    }
    const chipsH = rows.length * (CHIP.h + CHIP.gap) - CHIP.gap;
    const bandH = L.pad * 2 + L.above + Math.max(chipsH, 40);
    const mid = L.above ? y + L.pad + 20 : y + bandH / 2;
    nodes.push(mid);
    out.push(`<path d="M${L.labelX} ${y}H${L.right}" stroke="${t.line}"/>`);
    out.push(label(band.label, L.labelX, mid - 3, { size: 16, weight: 600, fill: t.fg }), label(band.role, L.labelX, mid + 16, { size: 13.5, fill: t.muted }));
    const top = L.above ? y + L.pad + L.above : y + (bandH - chipsH) / 2;
    rows.forEach((row, r) =>
      row.forEach(({ item, x: cx, w }) => {
        const core = band.core.includes(item);
        const cy = round(top + r * (CHIP.h + CHIP.gap));
        out.push(`<rect x="${round(cx)}" y="${cy}" width="${round(w)}" height="${CHIP.h}" rx="8" fill="${core ? t.accent : 'none'}" fill-opacity=".12" stroke="${core ? t.accent : t.line}"/>`);
        out.push(label(item, cx + CHIP.pad, cy + 20, { size: CHIP.size, mono: true, weight: core ? 600 : 400, fill: core ? t.fg : t.muted }));
      }),
    );
    y += bandH;
  });

  const H = Math.round(y + 12);
  const [first, last] = [nodes[0], nodes.at(-1)].map(round);
  const rail = [
    `<path d="M${L.rail} ${first}V${last}" stroke="${t.accent}" stroke-width="2"/>`,
    ...nodes.map((n) => `<circle cx="${L.rail}" cy="${round(n)}" r="5" fill="${t.sky[0]}" stroke="${t.accent}" stroke-width="2"/>`),
    `<g class="spark"><circle cx="${L.rail}" cy="${first}" r="11" fill="${t.accent}" fill-opacity=".25"/><circle cx="${L.rail}" cy="${first}" r="5" fill="${t.accent}"/></g>`,
  ];

  return svgDoc({
    width: L.W,
    height: H,
    title: 'Tech stack, in the order a request meets it',
    desc: stack.map((b) => `${b.label}: ${b.items.join(', ')}.`).join(' '),
    body: `${backdrop(t, L.W, H)}\n${rail.join('\n')}\n${out.join('\n')}`,
    css: `
@keyframes travel{0%,6%{transform:none}94%,100%{transform:translateY(${round(last - first)}px)}}
.spark{animation:travel 7s cubic-bezier(.6,0,.4,1) 1s infinite alternate}`,
  });
}
