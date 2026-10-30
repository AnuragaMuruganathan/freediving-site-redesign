import manifest from "./image-manifest.json";

const widths: Record<string, number[]> = manifest;

/**
 * Maps an original path to its pre-built WebP: "/images/gallery/03-reef-freediver.jpg" at 700px →
 * "/img/gallery/03-reef-freediver-800.webp" (the smallest built width that covers it).
 * Built by scripts/optimize-images.mjs — run `npm run images` after adding an image.
 */
export function imageUrl(src: string, width: number) {
  const available = widths[src];
  if (!available) throw new Error(`${src} has no built image. Run \`npm run images\`.`);
  const w = available.find((a) => a >= width) ?? available[available.length - 1];
  return src.replace(/^\/images\//, "/img/").replace(/\.\w+$/, `-${w}.webp`);
}
