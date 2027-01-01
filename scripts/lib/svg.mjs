import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));

const metrics = JSON.parse(readFileSync(join(ROOT, 'data/metrics.json'), 'utf8'));

const FONTS = {
  sans: { family: 'G', file: join(ROOT, 'assets/fonts/Geist.woff2') },
  mono: { family: 'GM', file: join(ROOT, 'assets/fonts/GeistMono.woff2') },
};

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const round = (n) => Math.round(n * 100) / 100;

/** 27359 -> 27.4k */
export const compact = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n));

/** Rendered width of `str` in px, from glyph advances measured in the browser (see scripts/measure.html). */
export function textWidth(str, size, { weight = 400, mono = false, tracking = 0 } = {}) {
  const chars = [...String(str)];
  const track = tracking * chars.length;
  if (mono) return (chars.length * metrics.mono * size) / metrics.size + track;
  const table = metrics.sans[weight] ?? metrics.sans[400];
  let w = 0;
  for (const ch of chars) w += table[ch] ?? table.o;
  return (w * metrics.kerningFactor * size) / metrics.size + track;
}

/** Cut `str` with an ellipsis so it fits in `max` px. */
export function truncate(str, max, size, opts = {}) {
  if (textWidth(str, size, opts) <= max) return str;
  let s = [...str];
  while (s.length && textWidth(s.join('') + '…', size, opts) > max) s.pop();
  return s.join('').trimEnd() + '…';
}

/** Greedy word wrap into at most `maxLines` lines; the last line is truncated if needed. */
export function wrap(str, max, size, opts = {}, maxLines = Infinity) {
  const words = String(str).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const next = line ? `${line} ${words[i]}` : words[i];
    if (textWidth(next, size, opts) <= max || !line) {
      line = next;
      continue;
    }
    lines.push(line);
    line = words[i];
    if (lines.length === maxLines - 1) {
      line = words.slice(i).join(' ');
      break;
    }
  }
  if (line) lines.push(lines.length === maxLines - 1 ? truncate(line, max, size, opts) : line);
  return lines;
}

let subsetter;
function hasSubsetter() {
  if (subsetter !== undefined) return subsetter;
  try {
    execFileSync('pyftsubset', ['--help'], { stdio: 'ignore' });
    subsetter = true;
  } catch {
    subsetter = false;
  }
  return subsetter;
}

/** Font bytes for the glyphs in `text`. Subsets with fonttools when it is installed (CI); embeds the whole face otherwise. */
function fontData(file, text) {
  if (!hasSubsetter()) return readFileSync(file);
  const dir = mkdtempSync(join(tmpdir(), 'font-'));
  const out = join(dir, 'subset.woff2');
  try {
    execFileSync('pyftsubset', [
      file,
      `--text=${[...new Set(text)].join('')} `,
      '--flavor=woff2',
      '--layout-features=kern,liga,calt,tnum',
      '--no-hinting',
      `--output-file=${out}`,
    ]);
    return readFileSync(out);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** Characters drawn inside <text> elements, so the subset holds exactly what is rendered. */
function textContent(body, className) {
  const re = new RegExp(`<text[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>([\\s\\S]*?)</text>`, 'g');
  let out = '';
  for (const m of body.matchAll(re)) {
    out += m[1]
      .replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
  }
  return out;
}

const BASE_CSS = `
.s{font-family:G,-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif}
.m{font-family:GM,ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace;font-variant-ligatures:none}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

/**
 * Wrap a card body in a standalone SVG document. Fonts are embedded as data URIs because
 * GitHub serves README images through a proxy that blocks external requests.
 */
export function svgDoc({ width, height, title, desc, body, css = '' }) {
  const faces = [];
  for (const [cls, font] of Object.entries({ s: FONTS.sans, m: FONTS.mono })) {
    const text = textContent(body, cls);
    if (!text) continue;
    const b64 = fontData(font.file, text).toString('base64');
    faces.push(`@font-face{font-family:${font.family};src:url(data:font/woff2;base64,${b64}) format('woff2');font-weight:100 900;font-display:block}`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title>
<desc id="desc">${esc(desc)}</desc>
<style>${faces.join('')}${BASE_CSS}${css}</style>
${body}
</svg>
`;
}

/** One <text> element. */
export function label(str, x, y, { size = 14, weight = 400, fill, anchor = 'start', tracking = 0, mono = false }) {
  const extra = (anchor === 'start' ? '' : ` text-anchor="${anchor}"`) + (tracking ? ` letter-spacing="${tracking}"` : '');
  return `<text class="${mono ? 'm' : 's'}" x="${round(x)}" y="${round(y)}" font-size="${size}" font-weight="${weight}" fill="${fill}"${extra}>${esc(str)}</text>`;
}

/** The night or morning backdrop shared by every large panel. */
export const backdrop = (t, W, H) => `<linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}"><stop stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="13.5" fill="url(#sky)" stroke="${t.line}"/>`;
