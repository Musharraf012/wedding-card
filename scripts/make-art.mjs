// Generates the original placeholder art in public/art. Run: npm run art
import sharp from "sharp";

let seed = 7;
const rand = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);
const pick = (list) => list[Math.floor(rand(0, list.length))];

const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`);
const save = (name, w, h, body, quality = 80) => sharp(svg(w, h, body)).webp({ quality }).toFile(`public/art/${name}.webp`);

const LEAVES = [["#a9b594", "#66754f"], ["#bcc5aa", "#7e8c68"], ["#97a584", "#55643f"], ["#cdd3bd", "#94a07e"]];
const BLOOMS = [["#fffefa", "#efe3c8", "#cdb688"], ["#fffaf2", "#f4ddc4", "#d3ac85"], ["#fdeee2", "#f0c4a8", "#cf9274"], ["#ffffff", "#f3ead6", "#c9b78e"]];

const grad = (id, inner, outer, extra = 'cx="50%" cy="85%" r="90%"') =>
  `<radialGradient id="${id}" ${extra}><stop stop-color="${inner}"/><stop offset="1" stop-color="${outer}"/></radialGradient>`;

// Shared paints, plus a gentle wobble that makes edges look brushed rather than cut.
const PAINT =
  LEAVES.map(([a, b], i) => `<linearGradient id="leaf${i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join("") +
  BLOOMS.map(([light, mid, deep], i) => grad(`petal${i}`, mid, light) + grad(`heart${i}`, deep, mid)).join("") +
  `<filter id="brush" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter>`;

const leaf = (x, y, a, s, tone = Math.floor(rand(0, LEAVES.length)), op = 0.93) => {
  const w = rand(17, 27), bend = rand(-9, 9);
  return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})" opacity="${op}">` +
    `<path d="M0 0C22 ${-w} 62 ${-w * 0.9 + bend} 96 ${bend}C66 ${w * 0.75 + bend} 26 ${w} 0 0Z" fill="url(#leaf${tone})"/>` +
    `<path d="M2 0Q48 ${bend * 0.2 - 3} 90 ${bend}" stroke="#eef0df" stroke-width="1.3" opacity=".6" fill="none"/></g>`;
};

const petal = (r, angle, fill, edge) =>
  `<path transform="rotate(${angle})" d="M0 0C${-r * 0.75} ${-r * 0.3} ${-r * 0.72} ${-r * 1.02} ${-r * 0.22} ${-r}Q0 ${-r * 0.86} ${r * 0.22} ${-r}C${r * 0.72} ${-r * 1.02} ${r * 0.75} ${-r * 0.3} 0 0Z" fill="${fill}" stroke="${edge}" stroke-width=".9" stroke-opacity=".55"/>`;

const bloom = (x, y, r, tone = Math.floor(rand(0, BLOOMS.length))) => {
  const turn = rand(0, 72), deep = BLOOMS[tone][2];
  const ring = (n, size, fill, off) => Array.from({ length: n }, (_, i) => petal(size * rand(0.9, 1.08), turn + off + (i * 360) / n + rand(-8, 8), fill, deep)).join("");
  const stamens = Array.from({ length: 11 }, () => {
    const a = rand(0, 6.28), d = rand(r * 0.08, r * 0.3);
    return `<path d="M0 0L${Math.cos(a) * d} ${Math.sin(a) * d}" stroke="#b08a48" stroke-width="1"/><circle cx="${Math.cos(a) * d}" cy="${Math.sin(a) * d}" r="${r * 0.045}" fill="#c99d4f"/>`;
  }).join("");
  return `<g transform="translate(${x} ${y})"><circle cx="6" cy="10" r="${r * 0.85}" fill="#6b5c38" opacity=".12"/>` +
    ring(5, r, `url(#petal${tone})`, 0) + (r > 24 ? ring(5, r * 0.66, `url(#petal${tone})`, 36) : "") + (r > 44 ? ring(4, r * 0.4, `url(#heart${tone})`, 10) : "") + stamens + `</g>`;
};

// An airy, arching spray of tiny blossoms and buds.
const spray = (x, y, angle, length) => {
  const bend = rand(-0.35, 0.35) * length;
  const at = (t) => [t * length, 2 * t * (1 - t) * bend];
  let out = `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M0 0Q${length / 2} ${bend} ${length} 0" stroke="#a08b5e" stroke-width="1.8" fill="none" opacity=".8"/>`;
  for (let t = 0.15; t <= 1; t += 0.055) {
    const [px, py] = at(t), side = rand(-1, 1) * 38 * (1.1 - t);
    out += `<path d="M${px} ${py}q14 ${side / 2} 20 ${side}" stroke="#a08b5e" stroke-width="1" fill="none" opacity=".7"/>`;
    out += rand() > 0.45 ? bloom(px + 20, py + side, rand(6, 12)) : Array.from({ length: 3 }, () => `<circle cx="${px + 20 + rand(-9, 9)}" cy="${py + side + rand(-9, 9)}" r="${rand(2.5, 5)}" fill="${pick(["#fffdf5", "#ecd9b4", "#d8b681", "#f3cdb2"])}"/>`).join("");
  }
  return out + "</g>";
};

// Leaves behind, fine sprays in the middle, large blooms in front.
const cluster = (cx, cy, rx, ry, leaves, blooms, size) =>
  `<g filter="url(#brush)">` +
  Array.from({ length: leaves }, () => leaf(cx + rand(-rx, rx) * 1.1, cy + rand(-ry, ry) * 1.1, rand(0, 360), rand(0.5, 1.15))).join("") +
  Array.from({ length: Math.ceil(blooms * 0.7) }, () => {
    const a = rand(0, 360), rad = (a * Math.PI) / 180;
    return spray(cx + Math.cos(rad) * rx * 0.45, cy + Math.sin(rad) * ry * 0.45, a, rand(0.5, 0.95) * Math.max(rx, ry));
  }).join("") +
  Array.from({ length: blooms }, () => bloom(cx + rand(-rx, rx) * 0.72, cy + rand(-ry, ry) * 0.72, rand(size * 0.42, size))).join("") +
  `</g>`;

// A hanging strand of jasmine.
const strand = (x, y, length) => {
  let out = `<path d="M${x} ${y}q18 ${length / 2} 0 ${length}" stroke="#8c9a76" stroke-width="2" fill="none"/>`;
  for (let t = 0.08; t <= 1; t += 0.06) {
    const px = x + 36 * t * (1 - t), py = y + length * t;
    out += leaf(px, py, pick([35, 145]) + rand(-20, 20), rand(0.22, 0.4)) + bloom(px + rand(-8, 8), py + 8, rand(8, 14));
  }
  return out;
};

const lantern = (x, y) =>
  `<g transform="translate(${x} ${y})"><path d="M0-330V-62" stroke="#a88a52" stroke-width="3" stroke-dasharray="10 5"/>` +
  `<circle cy="14" r="92" fill="url(#glow)"/><path d="M-30-34Q0-84 30-34Z" fill="#b08f54"/><circle cy="-66" r="7" fill="none" stroke="#b08f54" stroke-width="4"/>` +
  `<path d="M-38-34H38L48 26L26 72H-26L-48 26Z" fill="#fbe7b4" fill-opacity=".75" stroke="#a5834a" stroke-width="5"/>` +
  `<path d="M0-34V72M-22-34L-28 26L-14 72M22-34L28 26L14 72M-48 26H48" stroke="#a5834a" stroke-width="3" fill="none"/>` +
  `<path d="M-30 72H30L18 88H-18Z" fill="#b08f54"/></g>`;

// Pointed arch: springing line at y=640, apex at y=250.
const arch = (i) => `M${70 + i} 1990V640C${70 + i} 430 ${300 + i * 0.4} ${350 + i * 0.7} 450 ${230 + i * 1.3}C${600 - i * 0.4} ${350 + i * 0.7} ${830 - i} 430 ${830 - i} 640V1990`;

const lattice = Array.from({ length: 11 }, (_, r) =>
  Array.from({ length: 7 }, (_, c) => {
    const x = c * 110 + 120, y = r * 110 + 420;
    return `<g transform="translate(${x} ${y})"><rect x="-30" y="-30" width="60" height="60"/><rect x="-30" y="-30" width="60" height="60" transform="rotate(45)"/></g>`;
  }).join("")).join("");

await save("hero", 900, 1950,
  `<defs>${PAINT}
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e9e1cf"/><stop offset=".5" stop-color="#f7f2e6"/><stop offset="1" stop-color="#e4dbc5"/></linearGradient>
    <linearGradient id="stone" x1="0" x2="1"><stop stop-color="#cbb995"/><stop offset=".3" stop-color="#efe4cc"/><stop offset="1" stop-color="#d3c2a0"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="#ffe2a0" stop-opacity=".7"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
    <clipPath id="inside"><path d="${arch(46)}Z"/></clipPath>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="11"/></filter>
  </defs>
  <rect width="900" height="1950" fill="url(#wall)"/>
  <path d="${arch(46)}Z" fill="#fbf7ee"/>
  <g clip-path="url(#inside)">
    <g fill="none" stroke="#c6a75e" stroke-width="1.5" opacity=".13">${lattice}</g>
    <g filter="url(#soft)" opacity=".2">${Array.from({ length: 150 }, () => leaf(pick([rand(100, 280), rand(620, 800)]), rand(380, 1500), rand(20, 160), rand(0.6, 1.3), 0, 1)).join("")}</g>
  </g>
  <path d="${arch(23)}" fill="none" stroke="url(#stone)" stroke-width="46"/>
  <path d="${arch(0)}" fill="none" stroke="#b29c70" stroke-width="3"/>
  <path d="${arch(46)}" fill="none" stroke="#b29c70" stroke-width="3"/>
  <path d="${arch(23)}" fill="none" stroke="#c6a75e" stroke-width="2" stroke-dasharray="2 14" stroke-linecap="round"/>
  ${[46, 784].map((x) => `<rect x="${x}" y="630" width="70" height="22" rx="4" fill="#d5c4a1"/><rect x="${x + 8}" y="652" width="54" height="12" fill="#c5b28c"/>`).join("")}
  <rect y="1700" width="900" height="250" fill="#e8dfca"/>
  ${[0, 1, 2].map((i) => `<rect x="${120 - i * 60}" y="${1700 + i * 66}" width="${660 + i * 120}" height="26" rx="5" fill="#f5efe0"/><rect x="${120 - i * 60}" y="${1726 + i * 66}" width="${660 + i * 120}" height="40" fill="#d6c9ab"/>`).join("")}
  ${cluster(40, 420, 110, 260, 55, 9, 34)}${cluster(880, 300, 80, 150, 30, 5, 30)}
  ${strand(120, 260, 620)}${strand(196, 300, 360)}${strand(778, 270, 470)}${strand(706, 310, 250)}
  ${lantern(735, 520)}
  ${cluster(70, 140, 250, 180, 130, 30, 66)}${cluster(330, 70, 190, 90, 60, 11, 48)}
  ${cluster(850, 120, 180, 150, 80, 17, 56)}${cluster(620, 40, 140, 60, 35, 6, 40)}
  ${cluster(60, 1760, 170, 190, 90, 20, 60)}${cluster(860, 1790, 180, 170, 90, 20, 60)}
  ${cluster(250, 1880, 130, 70, 30, 7, 44)}${cluster(660, 1890, 130, 70, 30, 7, 44)}`);

// Soft out-of-focus garden for the closing screen.
seed = 31;
const blurred = await sharp(svg(600, 1100,
  `<defs>${PAINT}</defs><rect width="600" height="1100" fill="#3a3d30"/>` +
  Array.from({ length: 260 }, () => leaf(rand(-40, 640), pick([rand(0, 380), rand(760, 1120), rand(0, 1100)]), rand(0, 360), rand(0.8, 2.2), 2)).join("") +
  Array.from({ length: 40 }, () => bloom(rand(0, 600), pick([rand(0, 300), rand(820, 1100)]), rand(20, 55))).join(""))).png().toBuffer();
await sharp(blurred).blur(16).modulate({ brightness: 0.72 }).webp({ quality: 70 }).toFile("public/art/backdrop.webp");

// Paper grain for the envelope and dark sections (seamless enough at low opacity).
const noise = Buffer.alloc(240 * 240 * 4);
seed = 99;
for (let i = 0; i < noise.length; i += 4) {
  const v = rand() > 0.5 ? 255 : 0;
  noise.set([v, v, v, Math.floor(rand(0, 20))], i);
}
await sharp(noise, { raw: { width: 240, height: 240, channels: 4 } }).webp({ quality: 70, alphaQuality: 80 }).toFile("public/art/grain.webp");

const star = (x, y, r, fill = "#c6a75e") =>
  `<g transform="translate(${x} ${y})" fill="${fill}"><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}"/><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" transform="rotate(45)"/></g>`;

await save("divider", 600, 60,
  `<g stroke="#c29b6e" stroke-width="2"><path d="M70 30H250M350 30H530"/></g>` + star(300, 30, 11) + star(268, 30, 3.5) + star(332, 30, 3.5), 90);

await save("tile", 160, 160,
  `<g fill="none" stroke="#c29b6e" stroke-width="1.5" opacity=".2"><path d="M80 14L94 66L146 80L94 94L80 146L66 94L14 80L66 66Z"/><circle cx="0" cy="0" r="22"/><circle cx="160" cy="0" r="22"/><circle cx="0" cy="160" r="22"/><circle cx="160" cy="160" r="22"/></g>`, 90);
