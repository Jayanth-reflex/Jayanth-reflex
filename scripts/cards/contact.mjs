import { svgDoc, label, backdrop, wrap, round } from '../lib/svg.mjs';
import { contact } from '../content.mjs';

/** Closing banner: the hero's surface, settled. */
export function contactCard(t, size) {
  const mobile = size === 'mobile';
  const W = mobile ? 360 : 840;
  const H = mobile ? 330 : 270;
  const pad = mobile ? 24 : 40;
  const size1 = mobile ? 31 : 38;
  const out = [];
  let y = mobile ? 58 : 76;
  for (const line of wrap(contact.headline, W - pad * 2, size1, { weight: 700, tracking: -1 })) {
    out.push(label(line, pad, y, { size: size1, weight: 700, tracking: -1, fill: t.fg }));
    y += size1 * 1.12;
  }
  y += 4;
  for (const line of wrap(contact.text, W - pad * 2, 16.5)) {
    out.push(label(line, pad, y, { size: 16.5, fill: t.muted }));
    y += 25;
  }
  const ridges = [];
  const floor = H - 84;
  for (let r = 0; r < 9; r++) {
    const pts = [];
    for (let x = 1; x <= W; x += (W - 2) / 90) pts.push(`${round(x)} ${round(floor + r * 8 + r * r * 0.35 + (9 - r) * 0.5 * Math.sin(x / 60 + r * 0.5))}`);
    ridges.push(`<path d="M${pts.join('L')}" fill="none" stroke="${r === 0 ? t.accent : t.muted}" stroke-width="${r === 0 ? 2 : 1}" stroke-opacity="${r === 0 ? 1 : round(0.5 - r * 0.045)}"/>`);
  }
  return svgDoc({ width: W, height: H, title: contact.headline, desc: contact.text, body: `${backdrop(t, W, H)}\n${ridges.join('\n')}\n${out.join('\n')}` });
}
