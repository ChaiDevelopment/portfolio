import type { NextConfig } from "next";

// Static export: the whole site is plain HTML/CSS/JS in ./out,
// which Cloudflare Pages or Workers (static assets) can serve directly.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
