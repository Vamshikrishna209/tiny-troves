/**
 * The 1200 × 630 social sharing card (Open Graph / X / WhatsApp).
 *
 * Layout is centred so the square crop some messengers show (the middle
 * 630 × 630) still carries the mark and the name. Decoration uses the site's
 * own palette and illustration language: rolling sage hills, plump clouds, a
 * yolk sun, a rainbow and building blocks.
 *
 * Text is set in Arial Rounded MT Bold (ships with macOS), the closest system
 * face to the logo's rounded wordmark.
 */
import { BRAND, markShapes, sparkle } from "./mark.mjs";

const W = 1200;
const H = 630;
const FONT = `font-family="Arial Rounded MT Bold, Arial Rounded, Helvetica, sans-serif" font-weight="700"`;

const C = {
  paper: "#FFF4E0",
  sand: "#FBE6C4",
  yolk: "#FFC933",
  yolk50: "#FFF1C2",
  yolkInk: "#9A6400",
  sky: "#62C2F2",
  sky50: "#DDF2FE",
  skyDeep: "#1590D1",
  sage: "#86D46E",
  sage50: "#E4F7DB",
  sageDeep: "#3F9B3A",
  coral: "#FF7A59",
  coral50: "#FFE6DC",
  coralDeep: "#EC4F2C",
  lilac: "#B49CF5",
  lilacDeep: "#7755DD",
  inkSoft: "#5C544A",
};

function cloud(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="6" rx="58" ry="20" fill="${C.sky50}"/>
    <circle cx="-26" cy="-4" r="24" fill="#fff"/>
    <circle cx="6" cy="-18" r="32" fill="#fff"/>
    <circle cx="36" cy="-2" r="22" fill="#fff"/>
    <rect x="-50" y="-6" width="104" height="22" rx="11" fill="#fff"/>
  </g>`;
}

function sun(x, y) {
  const rays = Array.from({ length: 10 }, (_, i) => {
    const a = (i * 36 * Math.PI) / 180;
    const x1 = x + Math.cos(a) * 66, y1 = y + Math.sin(a) * 66;
    const x2 = x + Math.cos(a) * 88, y2 = y + Math.sin(a) * 88;
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${C.yolk}" stroke-width="10" stroke-linecap="round"/>`;
  }).join("");
  return `${rays}<circle cx="${x}" cy="${y}" r="52" fill="${C.yolk}"/><circle cx="${x - 16}" cy="${y - 16}" r="16" fill="#fff" opacity="0.35"/>`;
}

function block(x, y, size, fill, shade, letter, rotate = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rotate})">
    <rect x="${-size / 2}" y="${-size / 2 + 6}" width="${size}" height="${size}" rx="14" fill="${shade}"/>
    <rect x="${-size / 2}" y="${-size / 2}" width="${size}" height="${size}" rx="14" fill="${fill}"/>
    <text x="0" y="${size * 0.2}" text-anchor="middle" ${FONT} font-size="${size * 0.56}" fill="#fff">${letter}</text>
  </g>`;
}

function ball(x, y, r) {
  return `<g transform="translate(${x} ${y}) rotate(-20)">
    <circle r="${r}" fill="${C.lilac}"/>
    <path d="M${-r * 0.5} ${-r * 0.87}Q${r * 0.1} 0 ${-r * 0.5} ${r * 0.87}M${r * 0.5} ${-r * 0.87}Q${-r * 0.1} 0 ${r * 0.5} ${r * 0.87}" stroke="${C.yolk}" stroke-width="${r * 0.22}" fill="none" stroke-linecap="round"/>
    <circle cx="${-r * 0.38}" cy="${-r * 0.42}" r="${r * 0.16}" fill="#fff" opacity="0.5"/>
  </g>`;
}

function pill(cx, cy, label, bg, ink) {
  const fs = 27;
  const w = Math.round(label.length * fs * 0.56 + 52);
  return `<g>
    <rect x="${cx - w / 2}" y="${cy - 27}" width="${w}" height="54" rx="27" fill="${bg}"/>
    <text x="${cx}" y="${cy + 9.5}" text-anchor="middle" ${FONT} font-size="${fs}" fill="${ink}">${label}</text>
  </g>`;
}

/** Lays pills out on one centred row with a fixed gap. */
function pillRow(cy, items, gap = 16) {
  const fs = 27;
  const widths = items.map(([label]) => Math.round(label.length * fs * 0.56 + 52));
  const total = widths.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
  let x = (W - total) / 2;
  return items
    .map(([label, bg, ink], i) => {
      const cx = x + widths[i] / 2;
      x += widths[i] + gap;
      return pill(cx, cy, label, bg, ink);
    })
    .join("");
}

export function ogSvg() {
  const markSize = 168;
  const mx = (W - markSize) / 2;
  const my = 44;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BRAND.cream}"/>

  <!-- soft paper glow behind the centre -->
  <ellipse cx="600" cy="300" rx="470" ry="260" fill="${C.paper}"/>

  <!-- rainbow, bottom left -->
  <g fill="none" stroke-width="26">
    <circle cx="80" cy="660" r="240" stroke="${C.coral}"/>
    <circle cx="80" cy="660" r="214" stroke="${C.yolk}"/>
    <circle cx="80" cy="660" r="188" stroke="${C.sage}"/>
    <circle cx="80" cy="660" r="162" stroke="${C.sky}"/>
  </g>
  ${cloud(56, 470, 0.85)}

  <!-- sky -->
  ${cloud(170, 120, 1.25)}
  ${cloud(1000, 250, 0.85)}
  ${sun(1088, 108)}

  <!-- hills -->
  <path d="M0 586C150 548 300 540 470 566C650 594 820 548 1000 548C1090 548 1160 560 1200 572V630H0Z" fill="${C.sage}"/>
  <path d="M0 606C210 584 420 596 610 612C800 628 1000 594 1200 600V630H0Z" fill="#69C356"/>

  <!-- blocks and ball, bottom right -->
  ${block(1032, 508, 84, C.coral, C.coralDeep, "A", -4)}
  ${block(1124, 508, 84, C.sky, C.skyDeep, "B", 3)}
  ${block(1078, 424, 84, C.sage, C.sageDeep, "C", -2)}
  ${ball(884, 566, 30)}

  <!-- sparkles -->
  ${sparkle(330, 210, 16, C.yolk)}
  ${sparkle(880, 150, 13, C.coral)}
  ${sparkle(300, 330, 9, C.lilac)}
  ${sparkle(925, 330, 11, C.sky)}
  ${sparkle(760, 64, 9, C.yolk)}
  <circle cx="420" cy="90" r="6" fill="${C.lilac}"/>
  <circle cx="842" cy="236" r="5" fill="${C.yolk}"/>

  <!-- the mark -->
  <g transform="translate(${mx} ${my}) scale(${markSize / 64})">${markShapes({ id: "og" })}</g>

  <!-- wordmark -->
  <text x="600" y="316" text-anchor="middle" ${FONT} font-size="96" letter-spacing="-1">
    <tspan fill="${BRAND.pink}">Tiny</tspan> <tspan fill="${BRAND.green}">Troves</tspan>
  </text>
  <text x="600" y="380" text-anchor="middle" ${FONT} font-size="40" fill="${BRAND.ink}">A Little World of Big Discoveries</text>

  ${pillRow(448, [
    ["Playgroup", C.coral50, C.coralDeep],
    ["Nursery", C.yolk50, C.yolkInk],
    ["Jr. KG", C.sage50, C.sageDeep],
    ["Sr. KG", C.sky50, C.skyDeep],
  ])}

  <text x="600" y="520" text-anchor="middle" ${FONT} font-size="25" fill="${C.inkSoft}">Preschool &amp; Day Care  ·  Chandapura, Bengaluru</text>
</svg>
`;
}
