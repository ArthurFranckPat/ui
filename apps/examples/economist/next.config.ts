import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost", "192.168.1.41"],
  transpilePackages: ["@coss/economist"],
};

export default nextConfig;
