import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // Local replication assets (incl. SVG wordmarks) served straight from /public.
    unoptimized: true,
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
