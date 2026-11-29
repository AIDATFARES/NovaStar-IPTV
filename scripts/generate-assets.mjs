/**
 * Builds the NovaStar IPTV brand files and illustrations.
 *
 *   npm run assets
 *
 * Mark: a four-point star with a tilted orbit ring and a small satellite,
 * lime to emerald on graphite. Outputs:
 *   public/brand/novastar-mark.svg, public/brand/novastar-logo.svg,
 *   src/app/icon.svg, src/app/apple-icon.png, src/app/favicon.ico,
 *   public/brand/novastar-icon-{192,512}.png, public/og/novastar-share.png,
 *   public/images/art/*.webp, public/images/journal/*.webp
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = {
  lime: '#b8f53b', limeSoft: '#d9ff8a', emerald: '#22c58b', teal: '#129c74',
  bg: '#0b0c0f', panel: '#15181d', panel2: '#1c2027', line: '#2a2f37', screen: '#07080a',
  text: '#eef2ea', text2: '#b9c2b4', muted: '#7f887b', white: '#ffffff',
};
const FONT = 'Segoe UI, Arial, sans-serif';

/* ---------- Mark (64×64) ---------- */
const STAR = 'M32 9 C33.6 25 39 30.4 55 32 C39 33.6 33.6 39 32 55 C30.4 39 25 33.6 9 32 C25 30.4 30.4 25 32 9Z';
const markInner = (id = 'nm', tile = false) => `
  <defs>
    <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.limeSoft}"/><stop offset="0.5" stop-color="${C.lime}"/><stop offset="1" stop-color="${C.emerald}"/></linearGradient>
    <linearGradient id="${id}o" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.emerald}" stop-opacity="0.2"/><stop offset="1" stop-color="${C.lime}"/></linearGradient>
  </defs>
  ${tile ? `<rect width="64" height="64" rx="14" fill="${C.bg}"/><rect x="1" y="1" width="62" height="62" rx="13" fill="none" stroke="${C.line}" stroke-width="2"/>` : ''}
  <ellipse cx="32" cy="32" rx="27" ry="10.5" transform="rotate(-24 32 32)" fill="none" stroke="url(#${id}o)" stroke-width="3.2"/>
  <path d="${STAR}" fill="url(#${id}g)"/>
  <circle cx="56.2" cy="21.4" r="3.6" fill="${C.lime}"/>`;

const markSvg = (size = 64, tile = true) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner('nm', tile)}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="64" viewBox="0 0 250 64">
  <g>${markInner('lg')}</g>
  <text x="74" y="42" font-family="${FONT}" font-size="29" font-weight="700" letter-spacing="-0.8" fill="${C.text}">Nova<tspan fill="${C.lime}">Star</tspan></text>
  <text x="200" y="42" font-family="${FONT}" font-size="13" font-weight="700" letter-spacing="2.6" fill="${C.text2}">IPTV</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

/* ---------- Shared backdrop: graphite night, a soft nova glow, scattered stars ---------- */
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const stars = (w, h, n = 60) =>
  Array.from({ length: n }, () => {
    const x = (rnd() * w).toFixed(0), y = (rnd() * h).toFixed(0), r = (0.8 + rnd() * 1.8).toFixed(1), o = (0.25 + rnd() * 0.6).toFixed(2);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.white}" fill-opacity="${o}"/>`;
  }).join('');

const night = (w, h, { gx = 0.8, gy = 0.2 } = {}) => `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#111419"/><stop offset="1" stop-color="${C.bg}"/></linearGradient>
    <radialGradient id="glow" cx="${gx}" cy="${gy}" r="0.55"><stop offset="0" stop-color="${C.lime}" stop-opacity="0.22"/><stop offset="0.5" stop-color="${C.emerald}" stop-opacity="0.08"/><stop offset="1" stop-color="${C.emerald}" stop-opacity="0"/></radialGradient>
    <linearGradient id="gr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.lime}"/><stop offset="1" stop-color="${C.emerald}"/></linearGradient>
    <linearGradient id="grv" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C.emerald}"/><stop offset="1" stop-color="${C.lime}"/></linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <rect width="${w}" height="${h}" fill="url(#glow)"/>
  ${stars(w, h)}`;

const sparkle = (x, y, s = 1, fill = 'url(#gr)') => `<path transform="translate(${x - 32 * s} ${y - 32 * s}) scale(${s})" d="${STAR}" fill="${fill}"/>`;
const orbit = (cx, cy, rx, ry, rot = -18, op = 0.5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="none" stroke="${C.lime}" stroke-opacity="${op}" stroke-width="2.5" stroke-dasharray="3 10" stroke-linecap="round"/>`;

const screen = (x, y, w, h, inner = '', stroke = C.line) => `
  <g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" rx="8" fill="${C.panel2}" stroke="${stroke}" stroke-width="4"/>
    <rect x="10" y="10" width="${w - 20}" height="${h - 20}" rx="4" fill="${C.screen}"/>
    ${inner}
  </g>`;

const play = (cx, cy, r = 30) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.lime}"/><path d="M${cx - r * 0.28} ${cy - r * 0.42}l${r * 0.72} ${r * 0.42}-${r * 0.72} ${r * 0.42}z" fill="${C.bg}"/>`;

const tiles = (x, y, cols, rows, tw, th, gap = 10) =>
  Array.from({ length: cols * rows }, (_, i) => {
    const cx = x + (i % cols) * (tw + gap);
    const cy = y + Math.floor(i / cols) * (th + gap);
    const hot = i % 5 === 1;
    return `<rect x="${cx}" y="${cy}" width="${tw}" height="${th}" rx="4" fill="${hot ? C.emerald : '#1f242c'}" fill-opacity="${hot ? 0.85 : 1}"/>${hot ? '' : `<rect x="${cx + 7}" y="${cy + th - 13}" width="${tw * 0.55}" height="5" rx="2.5" fill="#39404b"/>`}`;
  }).join('');

const label = (x, y, text, size = 26, fill = C.text, weight = 700, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${text}</text>`;

const tagBox = (x, y, w, h, text, size = 22, fill = C.lime, color = C.bg) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}"/>${label(x + w / 2, y + h / 2 + size * 0.36, text, size, color, 800, 'middle')}`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  ${night(1200, 630, { gx: 0.82, gy: 0.35 })}
  ${orbit(960, 330, 250, 92, -20, 0.45)}
  <g transform="translate(80 60) scale(1.35)">${markInner('og')}</g>
  ${label(178, 117, 'Nova<tspan fill="' + C.lime + '">Star</tspan>', 56, C.text, 700)}
  ${label(424, 117, 'IPTV', 24, C.text2, 700)}
  ${label(80, 262, 'Live TV, films and series,', 54, C.text, 800)}
  <text x="80" y="330" font-family="${FONT}" font-size="54" font-weight="800" fill="url(#gr)">shining in up to 4K.</text>
  ${label(80, 400, '50,000+ live channels · 200,000+ movies &amp; series · TV guide', 26, C.text2, 500)}
  ${label(80, 440, 'USA · Canada · Europe · WhatsApp help around the clock', 26, C.text2, 500)}
  ${tagBox(80, 476, 250, 56, 'Plans from $35', 25)}
  ${screen(820, 230, 300, 200, tiles(22, 22, 4, 3, 53, 42, 9))}
  ${sparkle(1112, 214, 0.9)}
</svg>`;

/* ---------- Illustrations (1200×800) ---------- */
const illustrations = {
  // Home plan builder: one login lighting three screens
  'art/ns-household-screens': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800, { gx: 0.5, gy: 0.15 })}
    ${orbit(600, 380, 560, 210, -8, 0.3)}
    ${screen(70, 170, 640, 400, tiles(28, 28, 6, 4, 88, 72, 12))}
    <rect x="350" y="570" width="80" height="34" fill="#2a2f37"/><rect x="280" y="604" width="220" height="14" rx="7" fill="#2a2f37"/>
    ${screen(690, 320, 340, 230, `${play(170, 104, 38)}<rect x="34" y="176" width="190" height="10" rx="5" fill="#39404b"/>`)}
    ${screen(1000, 400, 150, 260, `<rect x="24" y="30" width="102" height="64" rx="5" fill="${C.emerald}"/><rect x="24" y="108" width="102" height="12" rx="6" fill="#39404b"/><rect x="24" y="130" width="64" height="12" rx="6" fill="#39404b"/>`, C.lime)}
    ${sparkle(600, 120, 1.6)}
    ${tagBox(70, 84, 330, 56, 'one login · three screens', 24)}
  </svg>`,
  // About + channels: three regions joined by orbits
  'art/ns-world-orbit': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800, { gx: 0.5, gy: 0.5 })}
    <circle cx="600" cy="410" r="170" fill="${C.panel}" stroke="${C.line}" stroke-width="4"/>
    <path d="M440 380 C 520 360 680 360 760 380 M450 450 C 530 470 670 470 750 450 M600 240 C 540 320 540 500 600 580 M600 240 C 660 320 660 500 600 580" fill="none" stroke="#2f353e" stroke-width="4"/>
    ${orbit(600, 410, 420, 150, -14, 0.55)}
    ${orbit(600, 410, 330, 250, 28, 0.3)}
    ${sparkle(600, 410, 1.5)}
    ${[[210, 300, 'USA'], [600, 120, 'CANADA'], [990, 520, 'EUROPE']].map(([x, y, t]) => `
      <circle cx="${x}" cy="${y}" r="16" fill="${C.lime}"/><circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${C.lime}" stroke-opacity="0.4" stroke-width="3"/>
      ${tagBox(x - 95, y + 44, 190, 52, t, 25, C.panel2, C.text)}`).join('')}
  </svg>`,
  // Features: devices under a constellation
  'art/ns-device-constellation': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800, { gx: 0.2, gy: 0.2 })}
    <path d="M150 140 L330 90 L520 160 L700 80 L880 150 L1050 100" fill="none" stroke="${C.lime}" stroke-opacity="0.35" stroke-width="2.5"/>
    ${[[150, 140], [330, 90], [520, 160], [700, 80], [880, 150], [1050, 100]].map(([x, y]) => sparkle(x, y, 0.45)).join('')}
    ${screen(70, 230, 560, 350, tiles(26, 26, 5, 3, 92, 86, 12))}
    <rect x="300" y="580" width="80" height="30" fill="#2a2f37"/><rect x="240" y="610" width="200" height="14" rx="7" fill="#2a2f37"/>
    ${screen(670, 320, 310, 210, play(155, 95, 32))}
    <rect x="640" y="530" width="370" height="20" rx="10" fill="#2a2f37"/>
    ${screen(1040, 350, 120, 210, `<rect x="20" y="30" width="80" height="52" rx="5" fill="${C.emerald}"/><rect x="20" y="96" width="80" height="10" rx="5" fill="#39404b"/>`, C.lime)}
    <rect x="160" y="664" width="170" height="44" rx="8" fill="${C.panel2}" stroke="${C.lime}" stroke-width="3"/>
    <rect x="520" y="652" width="150" height="62" rx="10" fill="${C.panel2}" stroke="${C.line}" stroke-width="3"/>
  </svg>`,
  /* ---- Blog covers ---- */
  'journal/ns-plan-ladder': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800, { gx: 0.85, gy: 0.1 })}
    ${[['3', '$35', 0], ['6', '$49.99', 1], ['12', '$69.99', 2]].map(([m, p, i]) => `
      <g transform="translate(${130 + i * 330} ${470 - i * 130})">
        <rect width="290" height="${190 + i * 130}" rx="8" fill="${C.panel}" stroke="${i === 2 ? C.lime : C.line}" stroke-width="${i === 2 ? 5 : 3}"/>
        ${label(30, 64, `${m} months`, 34, C.text2, 700)}
        ${label(30, 130, p, 52, i === 2 ? C.lime : C.text, 800)}
      </g>`).join('')}
    ${sparkle(1120, 120, 1.1)}
    ${tagBox(790, 140, 220, 46, 'Recommended', 22)}
  </svg>`,
  'journal/ns-steady-stream': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    ${night(1200, 800, { gx: 0.15, gy: 0.85 })}
    ${screen(220, 110, 760, 480, `<path d="M40 300 C 160 300 200 160 320 160 S 480 300 600 260 S 700 200 720 210" fill="none" stroke="url(#gr)" stroke-width="10" stroke-linecap="round"/><rect x="40" y="400" width="660" height="10" rx="5" fill="#262b33"/><rect x="40" y="400" width="470" height="10" rx="5" fill="${C.lime}"/>`)}
    <rect x="560" y="590" width="80" height="34" fill="#2a2f37"/><rect x="490" y="624" width="220" height="14" rx="7" fill="#2a2f37"/>
    ${sparkle(1040, 140, 1)}
  </svg>`,
  /* ---- Blog figures (factual diagrams) ---- */
  'journal/ns-cost-per-month': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <rect width="1200" height="800" fill="${C.panel}"/>
    <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.lime}"/><stop offset="1" stop-color="${C.emerald}"/></linearGradient></defs>
    <rect width="1200" height="10" fill="url(#g2)"/>
    ${label(80, 110, 'What one screen costs per month', 40, C.text, 800)}
    ${label(80, 156, 'Plan total divided by its number of months', 25, C.text2, 500)}
    ${[['3 months · $35', 11.67], ['6 months · $49.99', 8.33], ['12 months · $69.99', 5.83]].map(([t, v], i) => `
      ${label(80, 270 + i * 160, t, 30, C.text, 700)}
      <rect x="80" y="${290 + i * 160}" width="${v * 62}" height="56" rx="6" fill="${i === 2 ? 'url(#g2)' : '#2f353e'}"/>
      ${label(104 + v * 62, 330 + i * 160, `$${v.toFixed(2)} / month`, 30, i === 2 ? C.lime : C.text, 800)}`).join('')}
  </svg>`,
  'journal/ns-speed-per-screen': `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <rect width="1200" height="800" fill="${C.panel}"/>
    <defs><linearGradient id="bv" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C.emerald}"/><stop offset="1" stop-color="${C.lime}"/></linearGradient></defs>
    ${label(80, 110, 'Download speed to plan for, per screen', 40, C.text, 800)}
    ${label(80, 156, 'Typical figures; the real need varies with the stream and the app', 25, C.text2, 500)}
    <rect x="80" y="700" width="1040" height="3" fill="${C.line}"/>
    ${[['SD', 3, '~3 Mbps'], ['HD 720p', 6, '~5–8 Mbps'], ['Full HD', 12, '~10–15 Mbps'], ['4K UHD', 25, '25+ Mbps']].map(([t, v, s], i) => `
      <rect x="${140 + i * 260}" y="${700 - v * 18}" width="170" height="${v * 18}" rx="6" fill="${i === 3 ? 'url(#bv)' : '#2f353e'}"/>
      ${label(225 + i * 260, 688 - v * 18, s, 27, i === 3 ? C.lime : C.text, 800, 'middle')}
      ${label(225 + i * 260, 748, t, 28, C.text2, 700, 'middle')}`).join('')}
  </svg>`,
};

await mkdir(out('public', 'brand'), { recursive: true });
await mkdir(out('public', 'og'), { recursive: true });
await mkdir(out('public', 'images', 'art'), { recursive: true });
await mkdir(out('public', 'images', 'journal'), { recursive: true });

await writeFile(out('public', 'brand', 'novastar-mark.svg'), markSvg(64, false));
await writeFile(out('public', 'brand', 'novastar-logo.svg'), logoSvg);
await writeFile(out('src', 'app', 'icon.svg'), markSvg());

const png = (size) => sharp(Buffer.from(markSvg(size))).resize(size, size).png().toBuffer();
await sharp(await png(180)).toFile(out('src', 'app', 'apple-icon.png'));
await sharp(await png(192)).toFile(out('public', 'brand', 'novastar-icon-192.png'));
await sharp(await png(512)).toFile(out('public', 'brand', 'novastar-icon-512.png'));
const ico = pngToIco(await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(size) }))));
await writeFile(out('src', 'app', 'favicon.ico'), ico);
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('public', 'og', 'novastar-share.png'));

for (const [name, svg] of Object.entries(illustrations)) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(2400, 1600).webp({ quality: 90 }).toFile(out('public', 'images', `${name}.webp`));
}
console.log('Assets written:', Object.keys(illustrations).length, 'illustrations + brand files');
