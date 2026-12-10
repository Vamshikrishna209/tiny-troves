/**
 * The Tiny Troves mark, redrawn as a vector from the badge in /public/logo.png:
 * a night-sky disc in the logo's blue, a child's head with wind-blown hair
 * looking up, and the gold star they're wishing on. The disc keeps the logo's
 * open notch at the top right, where a small star sits.
 *
 * Drawn on a 64 × 64 grid. `markShapes()` returns bare SVG elements so the same
 * mark can be placed inside the favicon, the touch icons and the social image.
 */

export const BRAND = {
  blue: "#0C66B0",
  blueTop: "#1776C3",
  blueDeep: "#1E3F95",
  pink: "#D50073",
  green: "#2E9D00",
  gold: "#FFC72C",
  cream: "#FFFBF3",
  ink: "#33302B",
};

const r1 = (n) => Math.round(n * 100) / 100;

/** A four-point sparkle centred on (cx, cy). */
export function sparkle(cx, cy, r, fill, waist = 0.3) {
  const w = r * waist;
  return `<path d="M${r1(cx)} ${r1(cy - r)}L${r1(cx + w)} ${r1(cy - w)}L${r1(cx + r)} ${r1(cy)}L${r1(cx + w)} ${r1(cy + w)}L${r1(cx)} ${r1(cy + r)}L${r1(cx - w)} ${r1(cy + w)}L${r1(cx - r)} ${r1(cy)}L${r1(cx - w)} ${r1(cy - w)}Z" fill="${fill}"/>`;
}

/**
 * Child in profile, looking up and to the right at the star, hair streaming
 * back. Shoulders run off the bottom and are clipped to the disc, so the figure
 * sits in the badge the way it does in the logo.
 */
const CHILD =
  "M27 46.5" +
  // hair, back of the head, three tufts swept back
  "C22.5 49.5 17 51 12.5 49.5C16 47.5 17.8 45.6 18.8 43.2" +
  "C14.5 42.8 10.8 40 9.2 36C13 37.2 16.6 37 19 35.4" +
  "C15.6 32.2 14.4 28.2 15 24.2C17.6 26.8 20 27.8 22.4 28" +
  // crown and forehead
  "C23.6 22.4 28.2 18.8 33.6 18.8C39.4 18.8 43.4 22.6 44.3 27.4" +
  // nose, lips, chin
  "C44.8 29.2 46.2 30.2 47.8 31.4C48.3 32.4 47 33.4 45.3 33.8" +
  "C45.8 35 45.3 36.4 44.2 37C44.3 38.6 43.2 40.2 41.2 41" +
  "C39.8 41.6 38.4 41.8 37.2 41.8" +
  // neck and shoulders, run well past the disc and clipped
  "L38.2 47.6C44.5 48.6 50.5 52 55 59L55 70L8 70L8 58C13 52.5 20 49 27 46.5Z";

/**
 * @param {object} o
 * @param {string} o.id    unique prefix for gradient/mask ids
 * @param {boolean} o.tiny 16 px version: no notch or small stars, bigger star
 */
export function markShapes({ id = "tt", tiny = false } = {}) {
  return `
  <defs>
    <linearGradient id="${id}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${BRAND.blueTop}"/>
      <stop offset="0.55" stop-color="${BRAND.blue}"/>
      <stop offset="1" stop-color="${BRAND.blueDeep}"/>
    </linearGradient>
    <mask id="${id}-notch" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
      <rect width="64" height="64" fill="#fff"/>
      <circle cx="56.5" cy="9.5" r="10" fill="#000"/>
    </mask>
    <clipPath id="${id}-inner"><circle cx="32" cy="33" r="${tiny ? 26.5 : 27}"/></clipPath>
  </defs>
  <circle cx="32" cy="33" r="30" fill="url(#${id}-sky)"${tiny ? "" : ` mask="url(#${id}-notch)"`}/>
  <path d="${CHILD}" fill="#fff" clip-path="url(#${id}-inner)"/>
  ${tiny ? sparkle(23, 13, 9, BRAND.gold, 0.3) : sparkle(26, 11.5, 6.5, BRAND.gold, 0.28)}
  ${tiny ? "" : `<circle cx="13.5" cy="20" r="1.9" fill="${BRAND.gold}"/>`}
  ${tiny ? "" : `<circle cx="39" cy="10" r="1.5" fill="${BRAND.gold}" opacity="0.9"/>`}
  ${tiny ? "" : sparkle(57, 9, 5, BRAND.gold, 0.3)}`;
}

/** The standalone favicon SVG (transparent background). */
export function markSvg({ tiny = false, size } = {}) {
  const dims = size ? ` width="${size}" height="${size}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"${dims}>${markShapes({ id: "tt", tiny })}
</svg>
`;
}

/** The mark on a solid tile, inset so it survives iOS / Android icon masks. */
export function tileSvg({ size, inset, bg = BRAND.cream }) {
  const s = 64 * (1 - 2 * inset);
  const o = 64 * inset;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">
  <rect width="64" height="64" fill="${bg}"/>
  <g transform="translate(${o} ${o}) scale(${s / 64})">${markShapes({ id: "tile" })}</g>
</svg>
`;
}
