import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/dcollect",
  output: "standalone",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
