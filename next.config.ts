import type { NextConfig } from "next";

// Old Wix URLs → sections / course drawer on the single page.
const legacyRoutes: Record<string, string> = {
  "/freediving-courses": "/#courses",
  "/facilities": "/#school",
  "/blog": "/#journal",
  "/wave-1-beginner": "/#course-wave-1-beginner",
  "/wave-2-intermediate": "/#course-wave-2-intermediate",
  "/wave-3-advanced": "/#course-wave-3-advanced",
  "/master-program": "/#course-master-program",
  "/instructor-course": "/#course-instructor-course",
  "/surf-survival": "/#course-surf-survival",
  "/spearfishing": "/#course-spearfishing",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Like `unoptimized: true`, nothing goes through /_next/image or Vercel's image quota,
  // but the loader keeps a responsive srcset over the WebP files pre-built in public/img.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [800, 1600],
    imageSizes: [400],
  },
  async redirects() {
    return Object.entries(legacyRoutes).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
