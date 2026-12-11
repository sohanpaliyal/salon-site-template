import type { NextConfig } from "next";

// On GitHub Pages the site lives at https://<user>.github.io/<repo>/,
// so the build sets NEXT_PUBLIC_BASE_PATH="/<repo>". Locally it stays empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // plain HTML/CSS/JS in ./out — works on any static host
  basePath,
  trailingSlash: true,
  images: {
    // Static hosting has no image server, so images are served as-is.
    unoptimized: true,
    // Demo photos come from Unsplash (free licence). Client photos go in /public/images.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
