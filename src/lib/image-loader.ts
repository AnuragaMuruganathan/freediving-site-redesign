"use client";

import { imageUrl } from "./images";

// next/image loader (next.config.ts → images.loaderFile). Serves the static files from
// public/img instead of /_next/image, so no Vercel Image Optimization is used.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return imageUrl(src, width);
}
