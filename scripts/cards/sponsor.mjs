import { svgDoc, esc, textWidth, round } from '../lib/svg.mjs';
import { compact } from './oss.mjs';
import { sponsor as copy } from '../content.mjs';

const W = 640;
const H = 236;

/**
 * Hero for the GitHub Sponsors page: the pitch, then proof. Drawn close to 1:1 for that page's
 * column and left unanimated, so the text is there from the first paint.
 */
export function sponsorCard(t, data) {
  const merged = data.pullRequests.filter((p) => p.status === 'merged').length;
  const stats = [
    { value: compact(data.modelDownloads), label: 'model downloads' },
    { value: String(merged), label: 'upstream fixes merged' },
    ...copy.stats,
  ];

  const colW = (W - 48) / stats.length;
  const colors = t.ramp.slice(1);
  const cells = stats.map((s, i) => {
    const x = round(24 + i * colW);
    return `<rect x="${x}" y="142" width="28" height="3" rx="1.5" fill="${colors[i]}"/>
  <text class="s" x="${x}" y="182" font-size="32" font-weight="700" letter-spacing="-.6" fill="${t.fg}">${esc(s.value)}</text>
  <text class="s" x="${x}" y="204" font-size="12.5" fill="${t.muted}">${esc(s.label)}</text>`;
  });

  const lines = copy.headline.map(
    (l, i) => `<text class="s" x="24" y="${58 + i * 38}" font-size="31" font-weight="700" letter-spacing="-.7" fill="${i ? t.accent : t.fg}">${esc(l)}</text>`,
  );

  for (const s of stats) {
    if (textWidth(s.label, 12.5) > colW - 8) throw new Error(`Sponsor card label is too wide: ${s.label}`);
  }

  return svgDoc({
    width: W,
    height: H,
    title: copy.headline.join(' '),
    desc: stats.map((s) => `${s.value} ${s.label}`).join('. '),
    body: `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.well}" stroke="${t.line}"/>
${lines.join('\n')}
<line x1="24" y1="118" x2="${W - 24}" y2="118" stroke="${t.line}"/>
${cells.join('\n')}`,
  });
}
