import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML site to out/.
// NEXT_PUBLIC_BASE_PATH is set only when hosting under a sub-path
// (GitHub Pages: /mountainhub-web). Leave it unset for a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
};

export default nextConfig;
