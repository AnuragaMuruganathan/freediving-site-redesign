// Builds the deployed images from the originals in assets-src/images (see fetch-assets.mjs).
// Only images referenced from src/ as "/images/..." are built, as WebP at 400/800/1600px wide
// (never upscaled), into public/img. The widths per image go to src/lib/image-manifest.json,
// which the custom next/image loader (src/lib/image-loader.ts) reads.
// Usage: npm run images
import { readdir, readFile, writeFile, rm, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");
const ORIGINALS = path.join(ROOT, "assets-src");
const OUT = path.join(ROOT, "public", "img");
const MANIFEST = path.join(SRC, "lib", "image-manifest.json");

const PHOTO_WIDTHS = [400, 800, 1600];
// Logos shown at under 120 CSS px only need one small file.
const SMALL = /^\/images\/(partners\/|brand\/logo-mark)/;
const SMALL_WIDTHS = [240];

// Per-image fixes applied before resizing.
const crops = {
  // Google Maps capture: keep our pin, cut the neighbouring dive centre out of frame.
  "/images/brand/map.png": { left: 250, top: 250, width: 900, height: 405 },
};

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (/\.(tsx?|css)$/.test(entry.name)) yield p;
  }
}

const used = new Set();
for await (const file of walk(SRC)) {
  for (const m of (await readFile(file, "utf8")).matchAll(/\/images\/[\w/.-]+\.(?:jpe?g|png|webp)/g)) used.add(m[0]);
}

// Drop a width when it is within 15% of the previous one (same image, extra bytes).
function widthsFor(src, original) {
  const kept = [];
  for (const target of SMALL.test(src) ? SMALL_WIDTHS : PHOTO_WIDTHS) {
    const w = Math.min(target, original);
    if (!kept.length || w > kept.at(-1) * 1.15) kept.push(w);
    if (w === original) break;
  }
  return kept;
}

await rm(OUT, { recursive: true, force: true });
const manifest = {};
let bytes = 0;
let files = 0;

for (const src of [...used].sort()) {
  const input = path.join(ORIGINALS, src);
  let base = sharp(input).rotate();
  if (crops[src]) base = base.extract(crops[src]);
  const { width } = await base.clone().toBuffer({ resolveWithObject: true }).then((r) => r.info);
  const widths = widthsFor(src, width);
  const quality = SMALL.test(src) ? 82 : 70;

  for (const w of widths) {
    const out = path.join(OUT, src.replace(/^\/images\//, "").replace(/\.\w+$/, `-${w}.webp`));
    await mkdir(path.dirname(out), { recursive: true });
    const info = await base.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality, effort: 6 }).toFile(out);
    bytes += info.size;
    files++;
  }
  manifest[src] = widths;
}

// Social preview: one 1200×630 JPEG (WebP isn't reliable for link previews).
const og = await sharp(path.join(ORIGINALS, "images/gallery/03-reef-freediver.jpg"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile(path.join(OUT, "og.jpg"));
bytes += og.size;
files++;

// App icons: the 512px favicon source is far bigger than any tab needs.
await sharp(path.join(ORIGINALS, "app/icon.png")).resize(64, 64).png({ palette: true }).toFile(path.join(SRC, "app/icon.png"));
await sharp(path.join(ORIGINALS, "app/apple-icon.png")).png({ palette: true }).toFile(path.join(SRC, "app/apple-icon.png"));

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`${used.size} images → ${files} files, ${(bytes / 1024 / 1024).toFixed(2)} MB in public/img`);
