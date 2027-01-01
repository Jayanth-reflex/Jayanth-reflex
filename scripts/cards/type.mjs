import { svgDoc, label, textWidth, wrap, esc, round } from '../lib/svg.mjs';

// Type and controls that sit between the cards. GitHub allows no custom fonts in Markdown, so these are
// drawn at the real column width (846 on desktop, 293 on a 375px phone) to render close to 1:1.
const COLUMN = { desktop: 846, mobile: 293 };

/** Section heading. */
export function headingType(t, text) {
  const size = 30;
  return svgDoc({
    width: Math.ceil(textWidth(text, size, { weight: 700, tracking: -0.9 })) + 6,
    height: 52,
    title: text,
    desc: text,
    body: label(text, 0, 40, { size, weight: 700, tracking: -0.9, fill: t.fg }),
  });
}

/** Label of a collapsed section, sized to sit beside GitHub's own triangle. */
export function summaryType(t, text) {
  return svgDoc({
    width: Math.ceil(textWidth(text, 18, { weight: 600 })) + 10,
    height: 22,
    title: text,
    desc: text,
    body: label(text, 6, 16, { size: 18, weight: 600, fill: t.fg }),
  });
}

/** Running text. **Double stars** mark the phrases to read first. */
export function proseType(t, text, size) {
  const W = COLUMN[size];
  const font = size === 'mobile' ? 16.5 : 19;
  const lead = font * 1.55;
  const words = [];
  let strong = false;
  for (const part of text.split('**')) {
    for (const w of part.split(/(?<=\s)/)) if (w) words.push({ w, strong });
    strong = !strong;
  }
  const lines = [[]];
  let x = 0;
  for (const word of words) {
    const weight = word.strong ? 600 : 400;
    // A word can be split across runs ("workflows" + "."), so trailing space decides where a line may break.
    const prev = lines.at(-1).at(-1);
    if (x + textWidth(word.w.trimEnd(), font, { weight }) > W - 6 && (!prev || /\s$/.test(prev.w))) {
      lines.push([]);
      x = 0;
    }
    lines.at(-1).push(word);
    x += textWidth(word.w, font, { weight });
  }
  const body = lines.map((line, i) => {
    const runs = line.map(({ w, strong: s }) => (s ? `<tspan font-weight="600" fill="${t.fg}">${esc(w)}</tspan>` : esc(w))).join('');
    return `<text class="s" x="0" y="${round(font + i * lead)}" font-size="${font}" fill="${t.muted}" xml:space="preserve">${runs}</text>`;
  });
  return svgDoc({ width: W, height: Math.ceil(font + (lines.length - 1) * lead + 10), title: 'Text', desc: text.replaceAll('**', ''), body: body.join('\n') });
}

const ICONS = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7.5L12 13l8.5-5.5"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 11v5.5M8 7.6v.1M12 16.5V11M12 13.4c0-1.5 1-2.4 2.2-2.4s2 .9 2 2.4v3.1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
  model: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4.2 7.6L12 12l7.8-4.4M12 12v8.8"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5.5 3.5-5.5 3.5z"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
};
const PILL = 44;

/** A link drawn as a button. The gap to its neighbours is part of the image, so rows wrap evenly. */
export function buttonType(t, b, size) {
  const mobile = size === 'mobile';
  const font = mobile ? 13.5 : 15.5;
  const textW = textWidth(b.text, font, { weight: 600 });
  const gap = mobile ? 7 : 9;
  const inner = 18 + gap + textW;
  // Two half buttons fill the 278px column of a 360px phone.
  const width = mobile ? (b.full ? 278 : 139) : Math.ceil(inner + 36 + 10);
  const w = width - (mobile ? 6 : 10);
  const x = (w - inner) / 2;
  const ink = b.primary ? (t.name === 'dark' ? t.sky[0] : '#ffffff') : t.fg;
  const body = `<rect x=".5" y="4.5" width="${w - 1}" height="${PILL - 1}" rx="11" fill="${b.primary ? t.accent : t.well}" stroke="${b.primary ? t.accent : t.line}"/>
<g transform="translate(${round(x)} 17) scale(.75)" fill="none" stroke="${b.primary ? ink : t.accent}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[b.icon]}</g>
${label(b.text, x + 18 + gap, 31.5, { size: font, weight: 600, fill: ink })}`;
  return svgDoc({ width, height: PILL + 8, title: b.text, desc: b.text, body });
}

/** One line of an index: a name, what it is, and an arrow out. */
export function rowType(t, r, size) {
  const W = COLUMN[size];
  const mobile = size === 'mobile';
  const name = mobile ? 17 : 18;
  const font = mobile ? 15.5 : 16;
  const out = [`<path d="M0 .5H${W}" stroke="${t.line}"/>`, label(r.name, 0, 32, { size: name, weight: 600, fill: t.fg })];
  let y = 32;
  if (mobile) {
    y += 23;
    out.push(label(r.meta, 0, y, { size: 14, fill: t.accent }));
  } else {
    out.push(label(r.meta, W - 34, y, { size: 15, fill: t.accent, anchor: 'end' }));
  }
  out.push(`<path d="M${W - 15} 32l10-10M${W - 13} 21.5h8.5v8.5" fill="none" stroke="${t.muted}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
  y += 26;
  for (const line of wrap(r.text, mobile ? W - 4 : W - 130, font)) {
    out.push(label(line, 0, y, { size: font, fill: t.muted }));
    y += font * 1.5;
  }
  return svgDoc({ width: W, height: Math.round(y - font * 1.5 + 24), title: r.name, desc: `${r.meta}. ${r.text}`, body: out.join('\n') });
}
