import { svgDoc, esc, textWidth, wrap, round } from '../lib/svg.mjs';
import { hero as copy } from '../content.mjs';

const LAYOUTS = {
  desktop: { W: 840, H: 400, x: 40, textW: 440, headline: 46, proof: 17, small: 15, top: 62, cx: 640, spread: 300, horizon: 92, drop: 285, lift: 120, fade: 'x' },
  mobile: { W: 360, H: 518, x: 24, textW: 312, headline: 35, proof: 16, small: 14.5, top: 48, cx: 205, spread: 190, horizon: 296, drop: 172, lift: 66, fade: 'y' },
};

// A loss surface: one broad basin with ripples, u across and v from far (0) to near (1).
const MIN = { u: 0.12, v: 0.5 };
const loss = (u, v) => {
  const du = u - MIN.u;
  const dv = (v - MIN.v) * 1.5;
  const r2 = du * du + dv * dv;
  const ripple = 0.16 * Math.sin(5.2 * u + 1.3) * Math.cos(7 * v) + 0.07 * Math.sin(11 * u - 6 * v);
  return 1.25 * (1 - Math.exp(-2.6 * r2)) + ripple * Math.min(1, r2 * 4);
};

/** Gradient descent with light momentum from the far ridge down to the minimum. */
function descend() {
  let [u, v, mu, mv] = [0.74, 0.08, 0, 0];
  const e = 1e-3;
  const path = [[u, v]];
  for (let i = 0; i < 160; i++) {
    mu = 0.5 * mu - 0.012 * ((loss(u + e, v) - loss(u - e, v)) / (2 * e));
    mv = 0.5 * mv - 0.006 * ((loss(u, v + e) - loss(u, v - e)) / (2 * e));
    u += mu;
    v += mv;
    path.push([u, v]);
  }
  return path;
}

/** Banner: a model's loss surface at night (dark) or in morning haze (light), with training settling into the minimum. */
export function heroCard(t, size) {
  const L = LAYOUTS[size];
  const { W, H, x } = L;
  const project = (u, v) => {
    const depth = 0.55 + 0.45 * v;
    return [round(L.cx + u * L.spread * depth * 1.25), round(L.horizon + L.drop * v - loss(u, v) * L.lift * depth + L.lift)];
  };

  const ROWS = 30;
  const ridges = [];
  for (let r = 0; r <= ROWS; r++) {
    const v = r / ROWS;
    const pts = [];
    for (let i = 0; i <= 64; i++) pts.push(project(-1.35 + (2.7 * i) / 64, v).map((n) => Math.round(n * 10) / 10).join(' '));
    const line = `M${pts.join('L')}`;
    ridges.push(`<path d="${line}V${H + 40}H${pts[0].split(' ')[0]}Z" fill="url(#sky)"/><path d="${line}" fill="none" stroke="${t.muted}" stroke-opacity="${round(0.14 + 0.46 * v)}"/>`);
  }
  const steps = descend().map(([u, v]) => project(u, v));
  const [ex, ey] = steps.at(-1);

  const text = [];
  let y = L.top;
  const put = (str, fontSize, weight, fill, tracking = 0) =>
    text.push(`<text class="s" x="${x}" y="${round(y)}" font-size="${fontSize}" font-weight="${weight}" letter-spacing="${tracking}" fill="${fill}">${esc(str)}</text>`);
  put(copy.name, 22, 600, t.fg, -0.3);
  y += 25;
  put(copy.role, L.small + 1, 400, t.muted);
  y += L.headline + 22;
  for (const line of wrap(copy.headline, L.textW, L.headline, { weight: 700, tracking: -1.2 })) {
    put(line, L.headline, 700, t.fg, -1.2);
    y += L.headline * 1.1;
  }
  y -= 8;
  for (const line of wrap(copy.proof, L.textW - 60 * (size === 'desktop'), L.proof)) {
    put(line, L.proof, 400, t.fg);
    y += L.proof * 1.5;
  }
  // Availability sits on the baseline of the banner on desktop, and above the surface on mobile.
  y = size === 'desktop' ? H - 36 : H - 24;
  const status = `<circle cx="${x + 4}" cy="${round(y - 5)}" r="4" fill="${t.accent}"/>
<text class="s" x="${x + 17}" y="${y}" font-size="${L.small}" font-weight="600" fill="${t.fg}">${esc(copy.status)}</text>`;
  const place =
    size === 'desktop'
      ? `<text class="s" x="${round(x + 17 + textWidth(copy.status, L.small, { weight: 600 }) + 18)}" y="${y}" font-size="${L.small}" fill="${t.muted}">${esc(copy.place)}</text>`
      : '';

  const axis = L.fade === 'x' ? 'x1="0.44" y1="0" x2="0.7" y2="0"' : 'x1="0" y1="0.58" x2="0" y2="0.74"';
  return svgDoc({
    width: W,
    height: H,
    title: `${copy.name}, ${copy.role}`,
    desc: `${copy.headline} ${copy.proof} ${copy.status}. ${copy.place}.`,
    body: `<defs>
<linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}"><stop stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient>
<linearGradient id="fade" ${axis}><stop stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0.8" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset="0.75" stop-color="#000"/></linearGradient>
<radialGradient id="ember"><stop stop-color="${t.accent}" stop-opacity=".55"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></radialGradient>
<mask id="haze"><rect width="${W}" height="${H}" fill="url(#fade)"/><rect width="${W}" height="${H}" fill="url(#floor)"/></mask>
<clipPath id="frame"><rect width="${W}" height="${H}" rx="14"/></clipPath>
</defs>
<g clip-path="url(#frame)">
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<g mask="url(#haze)">
${ridges.join('\n')}
</g>
<circle class="glow" cx="${ex}" cy="${ey}" r="${size === 'desktop' ? 56 : 34}" fill="url(#ember)"/>
<path class="descent" d="M${steps.map((p) => p.join(' ')).join('L')}" pathLength="1" fill="none" stroke="${t.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="${ex}" cy="${ey}" r="4.5" fill="${t.accent}"/>
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="13.5" fill="none" stroke="${t.line}"/>
${text.join('\n')}
${status}
${place}`,
    // The page's only two animations: the descent draws once, then the minimum glows slowly.
    css: `
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.descent{stroke-dasharray:1;animation:draw 2.4s cubic-bezier(.3,0,.2,1) .3s both}
@keyframes breathe{50%{opacity:.45}}
.glow{animation:breathe 6s ease-in-out infinite}`,
  });
}
