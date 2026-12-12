#!/usr/bin/env node
/**
 * Turns the school's full-size camera originals into web-ready WebP files in
 * /public/gallery.
 *
 *   npm run optimise:photos
 *
 * Originals go in /photos-incoming (git-ignored; they are 10–20 MB each).
 * Each file is rotated upright from its EXIF orientation, resized so its long
 * edge is at most 1920 px (next/image makes the smaller responsive sizes from
 * this), and saved as WebP. All metadata is dropped: camera data and, for
 * phone photos, the GPS location of the school.
 *
 * iPhone HEIC files are first converted with macOS `sips`, because the sharp
 * build that ships with Next.js can't decode HEIC.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const SRC = join(process.cwd(), "photos-incoming");
const OUT = join(process.cwd(), "public", "gallery");
const LONG_EDGE = 1920;

/** Original file → served name. Descriptive names help image search. */
const PHOTOS = {
  "DSC03851.JPG": "sports-day-mic",
  "DSC03966.JPG": "sports-day-yoga-pyramid",
  "DSC03973.JPG": "sports-day-yoga-circle",
  "DSC09125 (1).JPG": "stencil-shapes",
  "DSC09130 (1).JPG": "peace-sign",
  "DSC09140.JPG": "big-smile",
  "DSC09200.JPG": "group-activity-with-teacher",
  "DSC09217.JPG": "shape-puzzle-friends",
  "DSC09416.JPG": "building-blocks",
  "DSC09429.JPG": "counting-with-teacher",
  "DSC09503.JPG": "high-five",
  "IMG_6652.HEIC": "running-on-the-lawn",
  "IMG_6653.HEIC": "friends-on-the-lawn",
  "IMG_6791.JPG": "circle-of-friends",
  "RRP_5730.JPG": "annual-day-dance-denim",
  "RRP_5805.JPG": "annual-day-dance",
};

const tmp = mkdtempSync(join(tmpdir(), "tt-photos-"));
let before = 0;
let after = 0;

try {
  for (const [file, name] of Object.entries(PHOTOS)) {
    let input = join(SRC, file);
    before += statSync(input).size;

    if (/\.heic$/i.test(file)) {
      const jpg = join(tmp, `${name}.jpg`);
      execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "100", input, "--out", jpg], {
        stdio: "ignore",
      });
      input = jpg;
    }

    const dest = join(OUT, `${name}.webp`);
    const info = await sharp(input)
      .rotate() // apply EXIF orientation, then drop it with the rest of the metadata
      .resize({ width: LONG_EDGE, height: LONG_EDGE, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80, effort: 6, smartSubsample: true })
      .toFile(dest);

    after += info.size;
    console.log(
      `${file.padEnd(18)} → ${`${name}.webp`.padEnd(34)} ${`${info.width}×${info.height}`.padEnd(10)} ${(info.size / 1024).toFixed(0).padStart(4)} KB`,
    );
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log(`\n${(before / 1048576).toFixed(1)} MB of originals → ${(after / 1048576).toFixed(1)} MB optimised`);
