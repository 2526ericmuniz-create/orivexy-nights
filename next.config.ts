import type { NextConfig } from "next";

// Web estática para GitHub Pages.
// NEXT_PUBLIC_BASE_PATH lo fija el workflow de GitHub Actions (p. ej. "/orivexy-nights");
// vacío para un repositorio <usuario>.github.io o en local.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BUILD_TIME: String(Date.now()) },
  poweredByHeader: false,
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
