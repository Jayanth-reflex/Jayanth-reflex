import { label, round } from '../lib/svg.mjs';

// One figure per case study, drawn in a w x h box at 0,0. In each, the ember line is the part I changed.

// Training loss logged by W&B run i1bjy50l (amd-hackathon-2026/docs/TRAINING_PROGRESS.md and JOURNEY.md).
const LOSS = [
  [10, 3.978], [20, 3.735], [30, 2.638], [40, 1.574], [50, 1.316], [60, 1.263], [70, 1.176], [80, 1.089], [90, 1.092], [100, 1.069],
  [110, 1.006], [120, 1.149], [130, 0.97], [140, 1.053], [150, 1.062], [160, 1.096], [200, 1.0087], [300, 0.9648], [400, 1.0399],
  [500, 1.0655], [600, 1.0406], [700, 0.9817], [800, 0.9142], [900, 0.8717], [950, 1.0832], [990, 0.9497], [1000, 0.9213],
  [1050, 0.9638], [1100, 0.9898], [1150, 0.9218], [1200, 1.0597], [1610, 0.865], [1696, 1.016],
];

function loss(t, w, h) {
  const left = 24;
  const base = h - 30;
  const px = (s) => round(left + ((Math.log10(s) - 1) / (Math.log10(1696) - 1)) * (w - left - 8));
  const py = (v) => round(20 + ((4 - v) / 3.4) * (base - 20));
  const out = [];
  for (const v of [1, 2, 3, 4]) {
    out.push(`<path d="M${left} ${py(v)}H${w}" stroke="${t.line}"/>`, label(v, 0, py(v) + 5, { size: 13, fill: t.muted }));
  }
  for (const s of [10, 100, 1000]) out.push(label(s.toLocaleString('en-US'), px(s), h - 6, { size: 13, fill: t.muted, anchor: s === 10 ? 'start' : 'middle' }));
  const line = LOSS.map(([s, v]) => `${px(s)} ${py(v)}`).join('L');
  out.push(`<linearGradient id="under" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t.accent}" stop-opacity=".3"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></linearGradient>
<path d="M${line}V${base}H${left}Z" fill="url(#under)"/>
<path d="M${line}" fill="none" stroke="${t.accent}" stroke-width="2.5" stroke-linejoin="round"/>`);
  out.push(`<circle cx="${px(10)}" cy="${py(3.978)}" r="4" fill="${t.accent}"/>`, label('3.98', px(10) - 4, py(3.978) - 12, { size: 17, weight: 700, fill: t.fg }));
  out.push(`<circle cx="${px(1610)}" cy="${py(0.865)}" r="4" fill="${t.accent}"/>`, label('0.87 best', px(1696), py(0.865) - 26, { size: 17, weight: 700, fill: t.fg, anchor: 'end' }));
  return out.join('\n');
}

function gates(t, w, h) {
  const y = h * 0.43;
  const stop = h - 34;
  const xs = [0.12, 0.34, 0.56].map((f) => f * w);
  const rx = 0.8 * w;
  const r = 30;
  const out = [`<path d="M${xs[0]} ${stop}H${w}" stroke="${t.line}"/>`];
  xs.forEach((x, i) => {
    out.push(`<path d="M${x} ${y + 12}V${stop}" stroke="${t.muted}" stroke-dasharray="2 5"/>`);
    out.push(`<path d="M${x} ${y - 46}V${y - 12}M${x} ${y + 12}V${y + 30}" stroke="${t.fg}" stroke-width="3" stroke-linecap="round"/>`);
    out.push(label(['Calories?', 'ETA?', 'Confirm?'][i], x, y - 60, { size: 14, weight: 600, fill: t.fg, anchor: 'middle' }));
  });
  out.push(`<path d="M0 ${y}H${rx - r}M${rx + r} ${y}H${w - 7}" stroke="${t.accent}" stroke-width="2.5" stroke-linecap="round"/>`);
  for (const x of xs) out.push(`<circle cx="${x}" cy="${y}" r="4.5" fill="${t.accent}"/>`);
  // Grace timer, drawn with a third of its time used up.
  const c = 2 * Math.PI * r;
  out.push(`<circle cx="${rx}" cy="${y}" r="${r}" fill="none" stroke="${t.line}" stroke-width="4"/>
<circle cx="${rx}" cy="${y}" r="${r}" fill="none" stroke="${t.accent}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${round(c * 0.67)} ${round(c)}" transform="rotate(-90 ${rx} ${y})"/>`);
  out.push(label('30s', rx, y + 6, { size: 17, weight: 700, fill: t.fg, anchor: 'middle' }));
  out.push(label('Grace', rx, y - 60, { size: 14, weight: 600, fill: t.fg, anchor: 'middle' }));
  out.push(`<path d="M${w - 12} ${y - 6}L${w - 5} ${y}L${w - 12} ${y + 6}" fill="none" stroke="${t.accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`);
  out.push(`<path d="M${rx} ${y + r + 6}V${stop}" stroke="${t.muted}" stroke-dasharray="2 5"/>`);
  out.push(label('Say stop at any point and nothing is ordered', w, h - 10, { size: 14, fill: t.muted, anchor: 'end' }));
  return out.join('\n');
}

function links(t, w, h) {
  const th = h * 0.42;
  const col = [0, w * 0.34, w];
  const out = [`<rect x="1" y="1" width="${w - 2}" height="${th}" rx="6" fill="none" stroke="${t.muted}"/>
<path d="M${col[1]} 1V${th + 1}M1 ${th / 2}H${w - 1}" stroke="${t.muted}"/>`];
  const r1 = th / 4 + 6;
  const r2 = (th * 3) / 4 + 6;
  out.push(label('Topic', 14, r1, { size: 14, weight: 600, fill: t.fg }), label('Source', col[1] + 14, r1, { size: 14, weight: 600, fill: t.fg }));
  out.push(label('Setup', 14, r2, { size: 14, fill: t.muted }), label('Install guide', col[1] + 14, r2, { size: 14, fill: t.fg }));
  out.push(`<path d="M${col[1] + 14} ${r2 + 5}h82" stroke="${t.accent}" stroke-width="2"/>`);
  const row = (name, y, text, addr) => {
    out.push(label(name, 0, y, { size: 14, fill: t.muted }));
    out.push(label(text, 58, y, { size: 13.5, mono: true, fill: t.fg }));
    if (addr) out.push(label(addr, 58 + text.length * 8.1, y, { size: 13.5, mono: true, weight: 600, fill: t.accent }));
  };
  // The link's address travels from the cell down to the converted text.
  const ay = h - 20;
  const ax = 58 + 15 * 8.1 + 40;
  const from = col[1] + 104;
  out.push(`<path d="M${from} ${r2 + 1}H${w * 0.82}Q${w * 0.88} ${r2 + 1} ${w * 0.88} ${r2 + 18}V${ay - 40}Q${w * 0.88} ${ay - 26} ${w * 0.82} ${ay - 26}H${ax + 12}Q${ax} ${ay - 26} ${ax} ${ay - 16}" fill="none" stroke="${t.accent}" stroke-width="2" stroke-linecap="round"/>`);
  row('Before', h - 66, 'Install guide');
  row('After', ay, '[Install guide]', '(https://…)');
  return out.join('\n');
}

function packets(t, w, h) {
  const out = [];
  const writes = [0.06, 0.2, 0.34, 0.48, 0.62].map((f) => f * w);
  const lane = (top, name, sends, color, dashed) => {
    const a = top + 30;
    const b = top + h * 0.33;
    out.push(label(name, 0, top + 8, { size: 14, weight: 600, fill: t.fg }));
    out.push(`<path d="M0 ${a}H${w}M0 ${b}H${w}" stroke="${t.line}"/>`);
    writes.forEach((x, i) => {
      out.push(`<path d="M${round(x)} ${a}L${round(sends[i])} ${b}" stroke="${color}" stroke-width="2"${dashed ? ' stroke-dasharray="3 5"' : ''}/>`);
      out.push(`<circle cx="${round(x)}" cy="${a}" r="4" fill="${t.fg}"/><circle cx="${round(sends[i])}" cy="${b}" r="4.5" fill="${color}"/>`);
    });
  };
  const gap = w * 0.035;
  lane(4, 'Default: small writes can wait', [writes[0] + gap, ...[0, 1, 2, 3].map((i) => w * 0.84 + i * 11)], t.muted, true);
  lane(h * 0.53, 'TCP_NODELAY: each one leaves at once', writes.map((x) => x + gap), t.accent, false);
  return out.join('\n');
}

export const figures = { loss, gates, links, packets };
