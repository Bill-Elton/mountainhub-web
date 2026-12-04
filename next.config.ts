import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML site to out/,
// which any static host (Cloudflare Pages, Vercel, Netlify, S3) can serve.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
