import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only — no Next.js server at runtime.
  output: "export",
  // Emit `listing/slug/index.html` so every static host serves the routes.
  trailingSlash: true,
  // Set in CI (GitHub Actions) for the project-page subpath, empty locally.
  basePath: process.env.BASE_PATH || "",
  images: {
    // Static export has no image optimizer; serve picsum.photos directly.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
