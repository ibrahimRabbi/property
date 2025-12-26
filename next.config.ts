import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  webpack: (config) => {
    config.resolve.fallback = { fs: false }; // Disable fallback for fs module
    return config;
  },
};

export default nextConfig;
