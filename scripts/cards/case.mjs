import { svgDoc, esc, textWidth, wrap, round } from '../lib/svg.mjs';

// Drawn at 380 so 14px text stays close to 12px when GitHub shrinks the card on a phone.
const W = 380;
const H = 392;
const PAD = 22;
const TEXT_X = 104;

/** One case study: concept, challenge, build, result, then the number that sums it up. */
export function caseCard(t, c, i) {
  const out = [];
  const put = (str, x, y, size, weight, fill, extra = '') =>
    out.push(`<text class="s" x="${round(x)}" y="${round(y)}" font-size="${size}" font-weight="${weight}" fill="${fill}"${extra}>${esc(str)}</text>`);

  put(`${i + 1}`.padStart(2, '0'), PAD, 36, 13.5, 600, t.accent);
  put(c.kind, PAD + 26, 36, 13.5, 400, t.muted);

  let y = 70;
  for (const line of wrap(c.concept, W - PAD * 2, 21, { weight: 600, tracking: -0.3 }, 2)) {
    put(line, PAD, y, 21, 600, t.fg, ' letter-spacing="-.3"');
    y += 26;
  }

  y = 134;
  for (const [label, text] of [['Challenge', c.challenge], ['Build', c.build], ['Result', c.result]]) {
    put(label, PAD, y, 14, 600, t.fg);
    for (const line of wrap(text, W - PAD - TEXT_X, 14)) {
      put(line, TEXT_X, y, 14, 400, t.muted);
      y += 20;
    }
    y += 10;
  }
  if (y > H - 62) throw new Error(`Case study copy is too long: ${c.slug}`);

  const [value, label] = c.metric;
  out.push(`<path d="M${PAD} ${H - 66}H${W - PAD}" stroke="${t.line}"/>`);
  put(value, PAD, H - 24, 32, 700, t.accent, ' letter-spacing="-.8"');
  put(label, PAD + textWidth(value, 32, { weight: 700, tracking: -0.8 }) + 12, H - 25, 14, 400, t.muted);

  return svgDoc({
    width: W,
    height: H,
    title: c.concept,
    desc: `${c.kind}. Challenge: ${c.challenge} Build: ${c.build} Result: ${c.result} ${value} ${label}.`,
    body: `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="13.5" fill="${t.well}" stroke="${t.line}"/>
${out.join('\n')}`,
  });
}
