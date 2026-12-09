import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/dcollect",
  output: "standalone",
  env: { NEXT_PUBLIC_RELEASE_BUILD_TIME: String(Date.now()) },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;