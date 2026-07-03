import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Brand photography is served from the local public directory.
    // Modern formats keep the golden-hour imagery light without losing warmth.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
