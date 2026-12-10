#!/usr/bin/env node
/**
 * Builds every favicon, app icon and the social sharing image from the vector
 * sources in scripts/brand/ and writes them to /public.
 *
 *   npm run generate:brand
 *
 * Re-run after changing the mark or the social card, then commit the output.
 * Uses sharp, which Next.js already installs for image optimisation. The social
 * card's text needs Arial Rounded MT Bold (included with macOS).
 */
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { BRAND, markSvg, tileSvg } from "./brand/mark.mjs";
import { ogSvg } from "./brand/og.mjs";

const PUBLIC = join(process.cwd(), "public");
const out = (name) => join(PUBLIC, name);

const png = (svg) =>
  sharp(Buffer.from(svg)).png({ compressionLevel: 9, adaptiveFiltering: true });

/** Packs PNG images into a .ico container (PNG-in-ICO, supported everywhere since Vista). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  const dir = Buffer.alloc(16 * images.length);
  let offset = header.length + dir.length;
  images.forEach(({ size, data }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2); // palette colours
    dir.writeUInt8(0, o + 3); // reserved
    dir.writeUInt16LE(1, o + 4); // colour planes
    dir.writeUInt16LE(32, o + 6); // bits per pixel
    dir.writeUInt32LE(data.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += data.length;
  });
  return Buffer.concat([header, dir, ...images.map((i) => i.data)]);
}

async function main() {
  const written = [];
  const save = async (name, buf) => {
    await writeFile(out(name), buf);
    written.push([name, buf.length]);
  };

  // Scalable favicon: full-detail mark, transparent background.
  await save("favicon.svg", Buffer.from(markSvg()));

  // Small PNG favicons. 16 px uses the simplified mark so it stays legible.
  const small = {};
  for (const size of [16, 32, 48]) {
    small[size] = await png(markSvg({ size, tiny: size === 16 })).toBuffer();
    await save(`favicon-${size}x${size}.png`, small[size]);
  }
  await save(
    "favicon.ico",
    ico([16, 32, 48].map((size) => ({ size, data: small[size] }))),
  );

  // iOS fills transparency with black and rounds the corners itself, so the
  // touch icon sits on the site's cream with a little breathing room.
  await save("apple-touch-icon.png", await png(tileSvg({ size: 180, inset: 0.1 })).toBuffer());

  // Android / PWA. Transparent "any" icons, plus a maskable one whose mark sits
  // inside the 80% safe zone so launchers can crop it to any shape.
  for (const size of [192, 512]) {
    await save(`android-chrome-${size}x${size}.png`, await png(markSvg({ size })).toBuffer());
  }
  await save(
    "android-chrome-maskable-512x512.png",
    await png(tileSvg({ size: 512, inset: 0.16 })).toBuffer(),
  );

  // Social sharing card. Palette PNG keeps it well under WhatsApp's ~300 KB
  // preview limit with no visible banding on these flat colours.
  await save(
    "og-image.png",
    await sharp(Buffer.from(ogSvg()))
      .png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 })
      .toBuffer(),
  );

  for (const [name, bytes] of written) {
    console.log(`${name.padEnd(38)} ${(bytes / 1024).toFixed(1).padStart(7)} KB`);
  }
  console.log(`\nTheme colour ${BRAND.cream}, brand blue ${BRAND.blue}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
