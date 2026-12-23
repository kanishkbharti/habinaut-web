import type { NextConfig } from "next";

// Static export: the whole site is plain HTML in `out/`, so it loads fast and
// every page is fully readable by search engines and AI crawlers without
// running JavaScript. Host it on Vercel, Netlify, Cloudflare Pages or GitHub Pages.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
