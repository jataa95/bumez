import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Bypass the Vercel image optimiser: every image is already a small, pre-sized
    // WebP or JPEG in /public, so it is served as-is and never counts towards
    // Vercel's image optimisation usage.
    unoptimized: true,
  },
};

export default nextConfig;
