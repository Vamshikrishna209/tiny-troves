#!/usr/bin/env node
/**
 * Imports the school's existing photographs from the live site into
 * /public/gallery so the rebuild uses real Tiny Troves imagery rather than the
 * illustrated fallback (and never stock photos).
 *
 *   npm run fetch:photos
 *
 * Downloads are written with their original names. Review them, keep the good
 * ones, then point the `src` values in lib/gallery.ts at the files you kept.
 * Convert to WebP/AVIF before shipping — next/image will then serve responsive
 * variants automatically.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ORIGIN = "https://tinytrovespreschool.in";
const OUT = join(process.cwd(), "public", "gallery", "_source");

// The live site's gallery lives at assets/img/gallery/outs/gallery7..21.png
const CANDIDATES = Array.from({ length: 15 }, (_, i) => `/assets/img/gallery/outs/gallery${i + 7}.png`);

await mkdir(OUT, { recursive: true });

let ok = 0, missing = 0;
for (const path of CANDIDATES) {
  const url = ORIGIN + path;
  try {
    const res = await fetch(url);
    if (!res.ok) { missing++; console.log(`  skip ${path} (${res.status})`); continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    const name = path.split("/").pop();
    await writeFile(join(OUT, name), buf);
    ok++;
    console.log(`  saved ${name}  ${(buf.length / 1024).toFixed(0)} KB`);
  } catch (err) {
    missing++;
    console.log(`  fail ${path}: ${err.message}`);
  }
}

console.log(`\n${ok} saved, ${missing} unavailable → public/gallery/_source`);
console.log("Next: pick the best shots, convert to .webp, and update lib/gallery.ts.");
