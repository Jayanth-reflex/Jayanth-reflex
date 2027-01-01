import { svgDoc, backdrop, esc, textWidth, wrap, round } from '../lib/svg.mjs';
import { impact } from '../content.mjs';

const LAYOUTS = {
  desktop: { W: 840, cols: 3, tileH: 166, pad: 24, value: 42, label: 15, context: 13 },
  mobile: { W: 360, cols: 2, tileH: 184, pad: 16, value: 36, label: 15, context: 13 },
};

/** Results from past roles as one panel of metric tiles, each with a bar showing what is left. */
export function impactCard(t, size) {
  const L = LAYOUTS[size];
  const rows = impact.length / L.cols;
  const H = rows * L.tileH;
  const tileW = L.W / L.cols;
  const out = [backdrop(t, L.W, H)];
  for (let c = 1; c < L.cols; c++) out.push(`<path d="M${c * tileW} 1V${H - 1}" stroke="${t.line}"/>`);
  for (let r = 1; r < rows; r++) out.push(`<path d="M1 ${r * L.tileH}H${L.W - 1}" stroke="${t.line}"/>`);

  impact.forEach((m, i) => {
    const x = round((i % L.cols) * tileW + L.pad);
    let y = Math.floor(i / L.cols) * L.tileH + L.pad + L.value * 0.75;
    const max = tileW - L.pad * 2 + 8;
    out.push(`<text class="s" x="${x}" y="${round(y)}" font-size="${L.value}" font-weight="700" letter-spacing="-1" fill="${t.fg}">−${m.cut}%</text>`);
    // The full track is the old number; the ember part is what is left of it.
    const barW = tileW - L.pad * 2;
    out.push(`<rect x="${x}" y="${round(y + 13)}" width="${barW}" height="4" rx="2" fill="${t.line}"/><rect x="${x}" y="${round(y + 13)}" width="${round((barW * (100 - m.cut)) / 100)}" height="4" rx="2" fill="${t.accent}"/>`);
    y += 44;
    for (const line of wrap(m.label, max, L.label, { weight: 600 })) {
      out.push(`<text class="s" x="${x}" y="${round(y)}" font-size="${L.label}" font-weight="600" fill="${t.fg}">${esc(line)}</text>`);
      y += 19;
    }
    y += 3;
    for (const line of wrap(m.context, max, L.context)) {
      if (textWidth(line, L.context) > max) throw new Error(`Impact tile text is too wide: ${line}`);
      out.push(`<text class="s" x="${x}" y="${round(y)}" font-size="${L.context}" fill="${t.muted}">${esc(line)}</text>`);
      y += 17;
    }
  });

  return svgDoc({
    width: L.W,
    height: H,
    title: 'Measured impact',
    desc: impact.map((m) => `${m.label}: −${m.cut}% (${m.context}).`).join(' '),
    body: out.join('\n'),
  });
}
